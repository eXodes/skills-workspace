`OrderProcessor.process` does five jobs in one method: pricing, discounts, shipping, email, persistence. The structural problems come first. Two correctness and security problems follow.

## Long Method (Divergent Change at class level) — significant
**Where:** `OrderProcessor.process` (lines 5-53)
**Why it matters:** Pricing rules, shipping rules, SMTP and SQL all live in one method. A change to any one of them means editing this method, and none can be tested without a mail server and a database.
**Fix:** Extract Method for each step, then Extract Class where a step has its own reason to change.
1. `calculate_subtotal(order)` (the item loop)
2. `apply_loyalty_discount(total, customer)`
3. `shipping_cost(total)`
4. `send_confirmation(order, total)`
5. `save(order, total)`

The "Send confirmation email" and "Save to database" comments are the Comments smell. They mark the seams where methods should be extracted. Extract them and the comments become method names.

After that, `process` reads as a short orchestration, and the email and database steps move to their own classes, `OrderNotifier` and `OrderRepository`. Pass them into `OrderProcessor.__init__` so tests can fake them.

## Switch Statements — significant
**Where:** the `if/elif` chain on `item.type` (lines 8-20)
**Why it matters:** Adding a product type, or changing a discount, means editing this chain. If the same type check appears elsewhere (tax, returns), you get Shotgun Surgery.
**Fix:** Replace Conditional with Polymorphism, or the lighter version Replace Type Code with Strategy.
- Give each type a pricing rule, for example `BookPricing`, `ElectronicsPricing` and `ClothingPricing`, each with `price(item)`.
- Look the rule up by type.
- Don't build a full class hierarchy for this. A dict of discount functions is enough and avoids over-engineering:

```python
DISCOUNTS = {
    'book': lambda p: p * 0.9,
    'electronics': lambda p: p * (0.85 if p > 1000 else 0.95),
    'clothing': lambda p: p * 0.8,
}
subtotal = sum(DISCOUNTS.get(i.type, lambda p: p)(i.price) for i in order.items)
```

If the rules grow state or more behaviour, move to real Strategy classes.

The `food` and `else` branches are identical. That is Duplicate Code, and the `food` branch can be deleted, since the default already covers it.

## Primitive Obsession (magic numbers) — moderate
**Where:** `0.9`, `0.85`, `0.95`, `1000`, `500`, `100`, `5.99`, `12.99`, `5`, `2`, `0.97`
**Why it matters:** Nobody can tell which number is a discount, a threshold or a fee. Prices change often, and each change means hunting through the logic.
**Fix:** Replace Magic Number with Symbolic Constant, for example `FREE_SHIPPING_THRESHOLD = 500`. Better, put the tables (discount rates, shipping tiers, loyalty tiers) in data.

Decompose Conditional also applies to the loyalty and shipping chains. Both fit in small, named functions.

## Feature Envy — moderate
**Where:** `order.customer.loyalty_years`, `order.customer.email`, `item.type`, `item.price`
**Why it matters:** The method reads the internals of `Customer` and `Item` and decides things they could answer themselves. These are also Message Chains (`order.customer.loyalty_years`).
**Fix:** Move Method.
- `Customer.loyalty_discount()` returns the multiplier.
- `Item.discounted_price()` returns the price after its type's discount, or the pricing strategy above does.
- Hide Delegate on `Order` for `customer_email`.

## Correctness and security problems (not smells, fix these first)

- **Hardcoded SMTP credentials** (line 40: `'password123'`) and host. Move them to environment variables or config. If this password was ever real, rotate it.
- **Side effects run in the wrong order and with no error handling.** The email is sent before the order is saved. If the database insert fails, the customer has a confirmation for an order that does not exist. If the SMTP call fails, the order is never saved. Save first, then notify. Wrap the SMTP and database work in `try/finally`, or use a `with` block, so connections close on error.
- **Shipping is computed on the discounted total.** An order can drop below the `500` free-shipping line because of its own discount. If that is not intended, compute shipping on the pre-discount subtotal.
- **Money as floats.** `price * 0.85` with floats produces rounding drift, and the email prints raw floats such as `Total: 87.30000000000001`. Use `Decimal` and format to two places.
- **The email is not a valid message.** `sendmail` is given a bare string, with no `Subject`, `From` or `To` headers. Build it with `email.message.EmailMessage`.
- **Bad `INSERT`.** `INSERT INTO orders VALUES (?, ?)` depends on column order. Name the columns.
- **Imports inside the method** (`smtplib`, `sqlite3`). Move them to module level. They are a symptom of the hidden dependencies above.

## Suggested shape after refactoring

```python
class OrderProcessor:
    def __init__(self, pricing, notifier, repository):
        self.pricing, self.notifier, self.repository = pricing, notifier, repository

    def process(self, order):
        total = self.pricing.total(order)   # subtotal, loyalty, shipping
        self.repository.save(order.id, total)
        self.notifier.confirm(order.customer.email, total)
        return total
```

## Order of work
1. Fix the credentials and the save/notify order. These are real bugs.
2. Extract Method for the five steps. This is safe and mechanical, and it is the biggest readability gain.
3. Replace the type chain with a lookup table or Strategy.
4. Do the rest (Feature Envy, constants, `Decimal`) as you touch the code.

Don't reach for Strategy classes, a Factory or other patterns until a second pricing variant shows up. A dict and a few small functions are enough here.
