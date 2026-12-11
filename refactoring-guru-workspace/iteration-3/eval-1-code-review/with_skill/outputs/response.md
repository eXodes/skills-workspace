`process` does five jobs in one method: item pricing, loyalty discount, shipping, email, and persistence. Two problems matter most. Both are below, then a few smaller ones.

## Divergent Change / Long Method (significant)
**Where:** `OrderProcessor.process`
**Why it hurts:** A new pricing rule, a new mail provider, and a new database each mean editing this same method. You also can't test the pricing math without a live SMTP server and a SQLite file.
**Fix:** Extract Method for each responsibility, then Extract Class for the ones that deserve a home. Do one step at a time and run tests between steps. If you have no tests yet, write a few for `process` first and mock the SMTP and DB calls (or just compare the returned totals).

1. **Extract Method** on the pricing blocks: `item_total(item)`, `apply_loyalty_discount(total, customer)`, `shipping_cost(total)`.
2. **Extract Method** on the side effects: `send_confirmation(order, total)` and `save_order(order, total)`.
3. **Extract Class** for the two side effects (`OrderNotifier`, `OrderRepository`) and pass them into `OrderProcessor.__init__`. Now the processor only coordinates, and tests can swap in fakes.

After steps 1 and 2:

```python
class OrderProcessor:
    def process(self, order):
        total = sum(self._item_total(i) for i in order.items)
        total = self._apply_loyalty_discount(total, order.customer)
        total += self._shipping_cost(total)
        self._send_confirmation(order, total)
        self._save_order(order, total)
        return total

    def _apply_loyalty_discount(self, total, customer):
        if customer.loyalty_years > 5:
            return total * 0.95
        if customer.loyalty_years > 2:
            return total * 0.97
        return total

    def _shipping_cost(self, total):
        if total > 500:
            return 0
        if total > 100:
            return 5.99
        return 12.99
```

The nested `if` in the loyalty and shipping methods became guard clauses (Replace Nested Conditional with Guard Clauses), and the duplicated `else` branch could be dropped. The `shipping` thresholds still run on the post-discount total, as in your original. Keep it that way unless the business rule says otherwise.

**Trade-off:** Step 3 adds two small classes and constructor wiring. Skip it if this is a one-off script. Do it if you want tests or expect to change how you send mail or store orders.

## Switch Statements on `item.type` (moderate)
**Where:** the `if/elif` chain over `item.type` in the item loop
**Why it hurts:** Each new product category means editing this chain. The electronics branch already has a nested price tier, and `food` and the `else` branch are identical, so one is redundant.
**Fix:** Don't reach for polymorphism yet. This chain exists in one place, and the cases are simple multipliers. The lowest-cost fix is Extract Method (`_item_total`) plus Substitute Algorithm: replace the chain with a lookup of discount rates, and keep the one special case (electronics over 1000) in a small function.

```python
DISCOUNTS = {'book': 0.9, 'clothing': 0.8, 'electronics': 0.95}  # food and unknown types: no discount

def _item_total(self, item):
    if item.type == 'electronics' and item.price > 1000:
        return item.price * 0.85
    return item.price * DISCOUNTS.get(item.type, 1.0)
```

Same behavior, 20 lines become 4, and a new simple category is one dictionary entry.

**When to escalate:** If pricing rules grow (per-type tax, bundles, rules that differ by customer), or this type switch starts appearing in other methods (shipping weight, return policy), then use Replace Type Code with Subclasses or Strategy, then Replace Conditional with Polymorphism: an `Item` subclass or `PricingStrategy` per category. For three or four stable multipliers, that would be overkill.

## Also noticed
- **Hardcoded SMTP credentials** (`'password123'`) in source. This is a security problem, not a design one. Move it to configuration or an environment variable. It matters more than any refactoring above.
- **Magic numbers** (`0.9`, `5.99`, `500`, `5`, `2` ...). Replace Magic Number with Symbolic Constant, or put them in the discount and shipping tables, so the business rules are named and readable.
- **Imports inside the method** (`smtplib`, `sqlite3`). They disappear naturally once the email and DB code move into their own classes.
- **Float arithmetic for money.** Use `Decimal` or integer cents, or rounding errors will creep into totals.
- **Email and DB are not atomic.** If the DB insert fails after the email goes out, the customer is told the order is confirmed but it isn't saved. Saving first and emailing second is safer. Splitting the side effects into separate methods makes that reorder a one-line change.
