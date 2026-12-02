# Code review: `OrderProcessor.process`

## Security (fix first)

- **Hardcoded SMTP credentials** (`'user@example.com'`, `'password123'`). They are in source control now. Rotate them, load from env or a secrets manager.
- **Customer email goes into a raw message with no headers.** `sendmail` with a bare string has no `Subject`, `From`, or `To`. Use `email.message.EmailMessage`. Any user-controlled value in headers risks header injection.
- **No TLS verification.** `starttls()` without `ssl.create_default_context()` does not verify the server certificate.

## Correctness bugs

- **Shipping is computed on the discounted total, after loyalty discount.** Confirm that is intended. Often free-shipping thresholds use pre-discount subtotal.
- **Float money.** `price * 0.9` and `total * 0.95` use floats. Use `Decimal` or integer cents, and round explicitly.
- **Quantity ignored.** Each item adds `item.price` once. If items have a quantity, totals are wrong.
- **Email and DB are not atomic.** The email is sent before the DB insert. If the insert fails, the customer is told "confirmed" and no order is saved. Persist first, send after commit.
- **Partial failure leaves no recovery.** No try/except, no `finally` for `server.quit()` or `conn.close()`. An exception leaks connections.
- **`INSERT INTO orders VALUES (?, ?)` has no column list.** It breaks silently if the schema changes.
- **Email shows raw float** (`Total: 123.4500000001`). Format it.
- **Duplicate processing.** Calling `process` twice emails twice and either errors or inserts twice. No idempotency check.

## Design problems

- **One method does everything:** pricing, discounts, shipping, email, persistence. It violates single responsibility, and you cannot test pricing without an SMTP server and a database.
- **Hardwired dependencies.** SMTP host, DB file, and sender are inlined. You cannot mock or swap them. Inject a mailer and a repository.
- **Imports inside the function.** Move them to module level.
- **New connection per call.** A new SMTP and SQLite connection is opened for every order.
- **Type-based `if/elif` chain.** Adding a category means editing this method (open/closed violation). Use a rate table or a per-type pricing strategy:

```python
DISCOUNTS = {'book': 0.10, 'clothing': 0.20}

def item_total(item):
    if item.type == 'electronics':
        return item.price * (0.85 if item.price > 1000 else 0.95)
    return item.price * (1 - DISCOUNTS.get(item.type, 0))
```

- **Redundant branch.** `food` and the `else` branch do the same thing. Merge them.
- **Magic numbers** everywhere (`0.9`, `1000`, `5`, `500`, `12.99`). Name them or move them to config.
- **Loyalty tiers and shipping tiers** are also if/elif ladders. Make them data tables.
- **`OrderProcessor` has no state,** so it should be a function or hold its injected collaborators.
- **A "process" method that mutates nothing but also returns the total** mixes a query and a command.

## Suggested structure

```python
class OrderProcessor:
    def __init__(self, mailer, repo, pricing):
        ...

    def process(self, order):
        total = self.pricing.total(order)
        self.repo.save(order.id, total)      # persist first
        self.mailer.send_confirmation(order.customer.email, total)
        return total
```

- `pricing.total`: item discounts, loyalty, shipping (pure, easy to unit test).
- `repo.save`: parameterized insert with a context manager (`with sqlite3.connect(...)`).
- `mailer.send_confirmation`: `EmailMessage`, TLS context, credentials from env.

## Tests

None shown. Pricing logic is now testable in isolation. Cover: each item type, the electronics boundary at 1000, loyalty boundaries (2 and 5 years), shipping boundaries (100 and 500), and an empty order.
