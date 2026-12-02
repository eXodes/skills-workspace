# Code Review: `OrderProcessor.process`

## Summary

`process` does too much. It prices items, applies discounts, calculates shipping, sends email, and writes to the database. It also has security, correctness, and reliability problems.

## Critical issues

**1. Hardcoded credentials (security)**
`server.login('user@example.com', 'password123')` puts a password in source control. Load SMTP host, user, and password from environment variables or a secrets manager. Rotate that password now.

**2. Side effects can fail after the fact, with no error handling**
- If SMTP fails (network, auth, timeout), `process` raises. The DB write never runs, so the order is lost, and the customer may or may not have been emailed.
- If the DB write fails after the email was sent, the customer is told "Order confirmed" for an order that was never saved.
- `server.quit()` and `conn.close()` are not in `try/finally` or context managers, so connections leak on error.
- Save first, then email. Make the email failure non-fatal (queue it or log and retry).

**3. Float money**
Prices are multiplied by floats (`0.9`, `0.85`) and summed. This causes rounding drift (for example `1234.5000000001`), and the email prints an unformatted float. Use `decimal.Decimal` or integer cents, and round once at a defined point.

**4. Shipping is computed on the discounted total**
Free shipping depends on `total` after discounts, and shipping tiers are thresholded on a post-discount value. This may be intended, but it is undocumented and surprising: a discount can push an order below the free-shipping line. Confirm the business rule.

## Design problems

**5. Single Responsibility violation**
One method handles pricing, loyalty discounts, shipping, email, and persistence. It cannot be tested without a live SMTP server and a real `orders.db` file. Split it into:
- pricing (pure function, no I/O)
- shipping (pure function)
- `notify(order, total)`
- `repository.save(order, total)`

Inject the mailer and repository through the constructor so tests can pass fakes.

**6. Type-switching on strings (Open/Closed violation)**
The `if/elif` chain on `item.type` means every new category edits this method. Use a lookup table (simplest):

```python
RATES = {'book': 0.90, 'clothing': 0.80, 'food': 1.00}

def item_price(item):
    if item.type == 'electronics':
        return item.price * (0.85 if item.price > 1000 else 0.95)
    return item.price * RATES.get(item.type, 1.00)
```

Or give each item/category a `discounted_price()` method (polymorphism) if the rules grow.

**7. Redundant branches**
`'food'` and the `else` branch do the same thing. Merge them.

**8. Magic numbers**
`0.9`, `1000`, `500`, `5.99`, `12.99`, `5`, `2`, `0.95`, `0.97` are unexplained. Name them or move them to config or data tables.

**9. Imports inside the method**
`smtplib` and `sqlite3` are imported mid-function. Move them to the top of the module (PEP 8).

## Data and correctness

**10. SQL insert without column names**
`INSERT INTO orders VALUES (?, ?)` depends on column order and count. Use `INSERT INTO orders (id, total) VALUES (?, ?)`. Parameterised queries are good, so there is no injection risk here. Also:
- The table is never created or migrated here.
- There is no idempotency guard. Reprocessing the same `order.id` either duplicates or raises on a primary key conflict. It would also re-send the email.
- A new connection per call is wasteful. Share a connection or pool.

**11. Email body**
- Plain text with no `From`, `To`, `Subject` headers, so many clients will show it oddly or spam-filter it. Use `email.message.EmailMessage`.
- `Total: {total}` is unformatted. Format to two decimals and include the currency.
- `order.customer.email` is not validated.
- Header injection is possible if the email contains newlines. `EmailMessage` handles this.

**12. Edge cases**
- Empty `order.items` yields total 0, which gets shipping 12.99 and a confirmation. Probably should be rejected.
- Negative prices or unknown types are not validated.
- `loyalty_years` boundaries (`> 5`, `> 2`) are exclusive. Check that exactly 5 or 2 years should not qualify.
- The method mixes the return value (total) with side effects, and names say nothing about either: `process` is vague.

## Suggested shape

```python
class OrderProcessor:
    def __init__(self, repo, mailer):
        self.repo, self.mailer = repo, mailer

    def process(self, order):
        total = price_order(order) + shipping_for(...)   # pure, testable
        self.repo.save(order.id, total)                  # persist first
        self.mailer.send_confirmation(order.customer.email, total)  # non-fatal
        return total
```

## Priority

1. Remove the hardcoded password and rotate it.
2. Fix ordering and error handling of email and DB.
3. Switch to `Decimal` or integer cents.
4. Extract pure pricing and shipping, inject the I/O.
5. Replace the type chain with a table, and name the constants.
