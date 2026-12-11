`process` does five jobs in one method: line-item pricing, loyalty discount, shipping, email, persistence. Two problems matter most. A few smaller ones follow.

## Divergent Change / Long Method (significant)
**Where:** `OrderProcessor.process`
**Why it hurts:** A new SMTP provider, a new database, a shipping-rate change and a new discount rule all edit the same method. You also cannot test pricing without a real mail server and a real SQLite file.
**Fix:** Extract Method first, then Extract Class. Run tests after each step.

1. Extract Method: `calculate_items_total(order)`, `apply_loyalty_discount(total, customer)`, `shipping_cost(total)`, `send_confirmation(order, total)`, `save_order(order, total)`.
2. `process` now reads as a short sequence of steps.
3. Extract Class: move email and persistence into `OrderNotifier` and `OrderRepository`, and pass them into `OrderProcessor.__init__`. The processor then has no smtplib or sqlite3 code, and tests can pass fakes.

```python
class OrderProcessor:
    def __init__(self, notifier, repository):
        self.notifier = notifier
        self.repository = repository

    def process(self, order):
        total = self._items_total(order.items)
        total = self._apply_loyalty_discount(total, order.customer)
        total += self._shipping_cost(total)
        self.notifier.send_confirmation(order.customer.email, total)
        self.repository.save(order.id, total)
        return total
```

**Trade-off:** This adds two small classes. That is justified here because email and DB are external systems you will want to fake in tests. Pricing and shipping can stay as private methods. They do not need their own classes yet.

## Switch Statements on `item.type` (moderate)
**Where:** the `if/elif` chain in the item loop
**Why it hurts:** Every new product category means editing this chain. If other code (returns, tax, reports) also branches on `item.type`, you get Shotgun Surgery.
**Fix:** The right size depends on how many places branch on type.

- **Only here (today):** after Extract Method, a lookup table (`DISCOUNTS = {'book': 0.9, 'clothing': 0.8, ...}`) is enough. Keep electronics as a small function because of its price threshold. This is Replace Magic Number with Symbolic Constant plus Decompose Conditional. No pattern needed.
- **Repeated elsewhere:** Replace Type Code with Subclasses (or Strategy), then Replace Conditional with Polymorphism: `Book.discounted_price()`, `Electronics.discounted_price()`. Each category owns its rule.

Do not go to polymorphism for four stable cases in one place. That is over-engineering.

## Also noticed
- **Hardcoded SMTP credentials** (`'password123'`) in source. This is a security issue, not just a style one. Move them to environment or config and rotate that password. Inject the config into the notifier.
- **Duplicate branch:** the `food` and `else` branches are identical. Drop `food`, or keep it only if you expect its rule to diverge.
- **Order of side effects:** the email is sent before the DB write. If the insert fails, the customer has a confirmation for an order that was never saved. Save first, then notify. The class split above makes this a one-line reorder.
- **Magic numbers** (`0.95`, `1000`, `500`, `5.99`) hide business rules. Name them as constants once they are in their own methods.
- **Imports inside the method** and `total` used as a float for money. Use module-level imports and `Decimal` or integer cents.
- **Connection handling:** `conn.close()` is skipped if `execute` raises. Use `with` or `try/finally` inside the repository.
