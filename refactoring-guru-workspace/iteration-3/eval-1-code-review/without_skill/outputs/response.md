# Code Review: `OrderProcessor.process`

## Summary

`process` does too much. It prices items, applies discounts, calculates shipping, sends email and writes to the database, all in one method. The result is hard to test, hard to change and unsafe in places.

## Critical issues

**1. Hardcoded credentials (security)**
`server.login('user@example.com', 'password123')` puts a secret in source control. Load SMTP host, user and password from environment variables or a secrets manager, and rotate this password now.

**2. No error handling, so failures can corrupt state**
- If SMTP fails, the exception propagates and the order is never saved, even though the total was computed.
- If the DB insert fails after the email was sent, the customer is told "Order confirmed" for an order that doesn't exist.
- Connections are not closed on error. Use `with` / `try/finally` (`contextlib.closing` for sqlite3, since its connection context manager only handles transactions).
- Email is an external side effect that can't be rolled back. Save first, then send, ideally via a queue or outbox so a mail outage doesn't fail the order.

**3. Money as floats**
`price * 0.9` and friends use binary floating point, which gives rounding errors (`0.1 + 0.2 != 0.3`). Use `decimal.Decimal` or integer cents, and round explicitly. The email also prints the raw float (for example `Total: 123.45000000000001`).

## Design problems (Single Responsibility, Open/Closed)

**4. God method with mixed concerns**
Pricing, discounts, shipping, notification and persistence all live in one method. You can't test the discount logic without an SMTP server and a database.

**5. Type-switching conditional on `item.type`**
Adding a category means editing this method. Move the rules into data or polymorphism:

```python
CATEGORY_DISCOUNT = {'book': Decimal('0.10'), 'clothing': Decimal('0.20')}
```

Electronics has a price-dependent rule, so use a small function or strategy per category. A dict lookup with a default of no discount replaces the chain.

**6. Redundant branch**
`food` and `else` do the same thing. Drop the `food` branch.

**7. Magic numbers**
`0.9`, `0.85`, `1000`, `5`, `2`, `500`, `100`, `5.99`, `12.99` are unnamed business rules. Name them as constants or put them in config.

**8. Hidden dependencies**
SMTP, sqlite and the file path `orders.db` are created inside the method, so nothing can be swapped or mocked. Inject a mailer and a repository through the constructor.

## Behavior and correctness concerns

**9. Loyalty discount and shipping order**
Shipping is calculated on the discounted total, so a loyalty discount can push an order under the free-shipping threshold. That may be intended, but it should be an explicit decision. Also check the boundaries: `> 5` means exactly 5 years gets only the lower tier, and `> 500` excludes exactly 500.

**10. Schema-dependent insert**
`INSERT INTO orders VALUES (?, ?)` relies on column order. Name the columns: `INSERT INTO orders (id, total) VALUES (?, ?)`.

**11. No idempotency**
Calling `process` twice for the same order sends two emails and inserts twice (or fails on a duplicate key). Guard against reprocessing.

**12. Email construction**
`sendmail` with a bare string has no `Subject` or `From`/`To` headers, so many clients will show it poorly or flag it as spam. Use `email.message.EmailMessage`.

**13. Misc**
- Imports inside the method should be at module level.
- No empty-order or negative-price validation.
- A new SMTP and DB connection per order is wasteful at volume.
- No logging.
- `process` returns the total but also has side effects, so the name hides what it does.

## Suggested structure

```python
from decimal import Decimal

class OrderProcessor:
    def __init__(self, pricing, mailer, repo):
        self.pricing, self.mailer, self.repo = pricing, mailer, repo

    def process(self, order):
        total = self.pricing.total(order)   # pure: items, loyalty, shipping
        self.repo.save(order.id, total)     # persist first
        self.mailer.send_confirmation(order.customer.email, total)  # then notify
        return total
```

- `PricingService` is pure and easy to unit test (item discounts, loyalty tier, shipping tiers as table-driven data).
- `Mailer` and `OrderRepository` wrap SMTP and sqlite, read config from the environment, and handle cleanup.
- Wrap save and email so a mail failure is logged or retried and doesn't undo a saved order.

## Priority order

1. Remove the hardcoded password and rotate it.
2. Fix the failure ordering and resource cleanup (save, then email).
3. Switch money to `Decimal`.
4. Extract pricing so it can be tested.
5. Replace the type conditional with a table and tidy the rest.
