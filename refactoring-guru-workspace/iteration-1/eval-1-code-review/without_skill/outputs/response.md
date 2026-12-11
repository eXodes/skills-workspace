# Review of `OrderProcessor.process`

The method works for the happy path, but it has security problems, correctness risks, and a design that will be painful to change.

## Critical

- **Hardcoded credentials.** `server.login('user@example.com', 'password123')` puts an SMTP password in source control. Load it from environment variables or a secrets manager, and rotate the exposed one.
- **No error handling or resource cleanup.** If `smtplib` or `sqlite3` raises, the connection leaks (`quit()` and `close()` are skipped). Use `with` / `try/finally` (`contextlib.closing`, `with sqlite3.connect(...)`).
- **Partial failure leaves inconsistent state.** The email goes out before the DB write. If the insert fails, the customer is told "Order confirmed!" for an order that was never saved. Persist first (ideally in a transaction), then notify. Email failure should not roll back or crash a saved order, and it should be retried or queued.
- **Money as floats.** `price * 0.9`, `* 0.85` and similar produce rounding errors (`0.1 + 0.2` problems). Use `decimal.Decimal` or integer cents, and round explicitly.

## Design problems

- **Violates Single Responsibility.** One method calculates discounts, calculates shipping, sends email, and writes to the database. You can't test pricing without a live SMTP server and a SQLite file.
- **Hardwired dependencies.** SMTP host, credentials, and DB path are all baked in. You can't swap or mock them. Inject a mailer and a repository (or at least pass them in the constructor).
- **Type-switch if/elif chain.** Every new item type means editing `process`, which violates Open/Closed. Replace it with a lookup table (`{'book': 0.9, ...}`), or a pricing strategy per type if rules grow.
- **Magic numbers everywhere.** Thresholds (1000, 500, 100, 5, 2), rates, and shipping fees are unnamed. Pull them into named constants or config.
- **Redundant branches.** `food` and `else` do the same thing, so the `food` branch is dead weight. Unknown types silently get full price, which may hide typos; consider failing loudly or logging.
- **Imports inside the method.** `smtplib` and `sqlite3` are imported on every call. Move them to the top of the module.
- **Class has no state.** `OrderProcessor` holds nothing, so it's really a function. That's fine, but then split it into small functions, or give it injected collaborators so the class earns its keep.

## Correctness and behavior concerns

- **Shipping is based on the discounted total.** Loyalty discount is applied before the free-shipping check, so a loyal customer can drop below the threshold. That may or may not be intended; make it explicit and test it.
- **Discount stacking is implicit.** Item discounts plus loyalty discount compound with no documented rule.
- **Unvalidated input.** There is no check for empty orders, negative prices, or a missing `customer.email`.
- **Email body is a raw string.** `sendmail` is given a message with no headers (`Subject`, `From`, `To`). Many servers will treat it as malformed or spam. Use `email.message.EmailMessage`. The total is also unformatted (`Total: 123.4500000001`).
- **`INSERT INTO orders VALUES (?, ?)` has no column list.** It breaks if the table schema changes. Name the columns: `INSERT INTO orders (id, total) VALUES (?, ?)`. The query is parameterized, which is good.
- **Not idempotent.** Retrying `process` re-sends the email and fails or duplicates on insert.
- **New connection per call.** Opening SMTP and SQLite connections for every order is slow under load.

## Suggested shape

```python
from decimal import Decimal, ROUND_HALF_UP

ITEM_DISCOUNTS = {'book': Decimal('0.90'), 'clothing': Decimal('0.80')}

def item_price(item):
    if item.type == 'electronics':
        rate = Decimal('0.85') if item.price > 1000 else Decimal('0.95')
    else:
        rate = ITEM_DISCOUNTS.get(item.type, Decimal('1'))
    return item.price * rate

def loyalty_rate(years):
    return Decimal('0.95') if years > 5 else Decimal('0.97') if years > 2 else Decimal('1')

def shipping_cost(total):
    if total > 500: return Decimal('0')
    return Decimal('5.99') if total > 100 else Decimal('12.99')

class OrderProcessor:
    def __init__(self, repo, mailer):
        self.repo, self.mailer = repo, mailer

    def process(self, order):
        subtotal = sum(item_price(i) for i in order.items) * loyalty_rate(order.customer.loyalty_years)
        total = (subtotal + shipping_cost(subtotal)).quantize(Decimal('0.01'), ROUND_HALF_UP)
        self.repo.save(order.id, total)                    # persist first
        self.mailer.send_confirmation(order.customer.email, total)
        return total
```

`repo` and `mailer` own their connections and use context managers. Credentials come from the environment.

## Priority order

1. Remove the hardcoded password.
2. Fix the save-then-notify ordering and add error handling.
3. Switch to `Decimal`.
4. Separate pricing from I/O and inject the dependencies.
5. Replace the type chain with data and add tests for the pricing rules.
