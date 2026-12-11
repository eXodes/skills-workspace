# Code review: `OrderProcessor.process`

The method does too much and has several real bugs and security problems. Findings are ordered by severity.

## Critical

**1. Hardcoded credentials (line 40).** `'user@example.com'` / `'password123'` are in source. Move them to env vars or a secrets manager, and rotate the password, since it is now in version control.

**2. Email and DB failures break the order flow.** There is no error handling or transaction boundary.
- If SMTP fails (network, auth, timeout), `process` raises and the order is never saved, or the customer is never told.
- If the email sends and the DB write fails, the customer gets a confirmation for an order that was not persisted.
- `server.quit()` and `conn.close()` are skipped on exceptions. Use `with` / `try/finally` (`contextlib.closing`, `with smtplib.SMTP(...)`).
- No SMTP timeout is set, so a hung server blocks the caller.

**3. Wrong order of side effects.** Persist first, then notify. Better still, enqueue the email (outbox or background job) so a slow mail server cannot block or fail order processing.

## Correctness bugs

**4. Money as `float`.** `price * 0.9`, `0.85` and so on accumulate rounding errors, and the total can come out as `53.699999...`. Use `decimal.Decimal` (or integer cents) and round explicitly.

**5. Shipping threshold uses the discounted total.** Free shipping at `> 500` is checked after item and loyalty discounts. That may or may not be intended, but it is undocumented, so a customer can lose free shipping because a discount was applied. Decide and document it.

**6. Quantity is ignored.** `item.price` is added once per line. If items have a `quantity`, the total is wrong.

**7. Dead branch.** The `'food'` branch and the `else` branch are identical, so the `food` case is redundant. Unknown types silently get no discount, which can hide typos. Consider raising on unknown types.

**8. Email body is not a valid message.** `sendmail` is given a bare string with no `From`/`To`/`Subject` headers. Use `email.message.EmailMessage` and `send_message`. The total is also unformatted (`Total: 53.699999`).

**9. DB schema is fragile.** `INSERT INTO orders VALUES (?, ?)` depends on column order. Name the columns. There is also no handling of duplicate `order.id`, so processing the same order twice either fails or double-inserts. The method is not idempotent, and a retry would send a second email.

## Design problems

**10. Single Responsibility violation.** One method does pricing, discounting, shipping, email, and persistence. It cannot be unit tested without a live SMTP server and a real `orders.db` file.

**11. Hardcoded infrastructure.** SMTP host, port, sender, and DB path are baked in. Inject them, or inject collaborators (`mailer`, `repo`) through `__init__` so tests can use fakes.

**12. Magic numbers.** Rates and thresholds (`0.9`, `1000`, `5`, `2`, `500`, `12.99`) are scattered through the code. Name them as constants or put them in a config table.

**13. Type-switch conditionals.** The `if item.type == ...` chain has to be edited for every new category (open/closed violation). Use a lookup table of discount rates, or polymorphism or strategy objects if the rules get more complex:
```python
DISCOUNTS = {'book': Decimal('0.90'), 'clothing': Decimal('0.80')}
```
Electronics need a tiered rule, so a small function per category fits better there.

**14. Imports inside the method.** `import smtplib` and `import sqlite3` belong at module top (PEP 8). Function-level imports hide dependencies and run on every call.

**15. Opening a new DB connection per call.** This is inefficient and hurts transactionality. Pass in a connection or repository.

**16. No input validation.** Missing `order.customer`, a `None` email, negative prices, and empty `order.items` are all unchecked. A comment-labelled section ("Send confirmation email") is a sign that the code should be a separate method.

## Suggested structure

```python
class OrderProcessor:
    def __init__(self, pricing, mailer, repo):
        self.pricing, self.mailer, self.repo = pricing, mailer, repo

    def process(self, order):
        total = self.pricing.total(order)   # items + loyalty + shipping, Decimal
        self.repo.save(order.id, total)      # persist first
        self.mailer.send_confirmation(order.customer.email, total)  # or enqueue
        return total
```

- `PricingService`: item discounts (table-driven), loyalty discount, shipping. Pure functions, easy to test.
- `Mailer`: SMTP via config and env secrets, with proper message headers.
- `OrderRepository`: parameterized, named-column inserts, in a transaction.

## What is OK
- The SQL insert is parameterized, so there is no SQL injection.
- `starttls()` is used before login.

## Priority fix list
1. Remove and rotate the hardcoded password.
2. Switch to `Decimal`.
3. Add error handling and `with`/`finally` for resources, and reorder to save-then-notify.
4. Split pricing, email, and persistence, and inject dependencies.
5. Replace the type-switch with a data table.
