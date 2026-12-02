# Review: `OrderProcessor.process`

`process` does pricing, discounts, shipping, email, and persistence in one method. Every change to any of those concerns means editing this one method. Issues are ordered by impact.

## Long Method / Divergent Change — significant
**Where:** `OrderProcessor.process` (the whole method, about 50 lines)
**Why it matters:** One method has five reasons to change (item pricing, loyalty discount, shipping tiers, email, DB). Pricing can't be tested without a live SMTP server and a SQLite file. The `# Send confirmation email` and `# Save to database` comments mark blocks that want to be their own named methods.
**Fix:**
1. **Extract Method** for each block: `_items_total(order)`, `_apply_loyalty_discount(total, customer)`, `_shipping_cost(total)`, `_send_confirmation(order, total)`, `_save(order, total)`.
2. Make `process` read as a short sequence of those calls.
3. Where the pricing steps are pure, **Extract Class** (e.g. `PriceCalculator`) so the I/O stays in `OrderProcessor`. This leaves `OrderProcessor` with orchestration and the calculator with maths you can unit-test.

## Hardcoded credentials and hard-wired infrastructure — significant
**Where:** `server.login('user@example.com', 'password123')`, the SMTP host, `sqlite3.connect('orders.db')`
**Why it matters:** The password is committed to source, which is a security problem on top of a design problem. The class also can't run without real SMTP and a real DB file. Imports inside the method hide those dependencies.
**Fix:**
- Move secrets to environment variables or a secrets manager. Rotate that password, since it's now in version control history.
- Move imports to module top.
- Inject collaborators through the constructor (`OrderProcessor(mailer, repository)`). This is **Extract Class** for `EmailNotifier` and `OrderRepository`, passed in as dependencies. Tests can then pass fakes.

## Switch Statements — moderate
**Where:** the `if item.type == 'book' / 'electronics' / ...` chain
**Why it matters:** Adding a product type means editing `process`. The same type switch will likely appear elsewhere (display, tax, returns), which becomes Shotgun Surgery. Item type is a string, so a typo like `'bok'` silently gets full price.
**Fix, in order of cost:**
- **Lightweight (probably enough now):** replace the chain with a lookup table, `DISCOUNTS = {'book': 0.9, 'clothing': 0.8, 'food': 1.0}`, plus a small function for the electronics price threshold. This is **Replace Magic Number with Symbolic Constant** plus **Extract Method**.
- **If type-specific behaviour grows (or the switch shows up in other places):** **Replace Conditional with Polymorphism**, or **Replace Type Code with Strategy**, with a `pricing_strategy` per item type (`BookPricing`, `ElectronicsPricing`, ...).
- Don't jump to a full pattern with 4 types and one switch. The table is enough until the behaviour diverges.

## Duplicate Code / Dead branch — minor
**Where:** the `'food'` and `else` branches both do `total += item.price`
**Why it matters:** Identical branches are noise and suggest "food" was meant to behave differently, or was added for documentation only.
**Fix:** **Consolidate Conditional Expression**. Drop the `'food'` branch (or let it fall to the default rate of 1.0). Decide explicitly whether unknown types should be accepted or rejected.

## Magic Numbers — minor
**Where:** `0.9`, `0.85`, `0.95`, `1000`, `5`, `2`, `0.97`, `500`, `100`, `5.99`, `12.99`
**Why it matters:** Business rules are buried as bare literals. Nobody can tell what `0.97` means without reading the surrounding branch.
**Fix:** **Replace Magic Number with Symbolic Constant**, or keep rules in named tables (`LOYALTY_TIERS`, `SHIPPING_TIERS`). The loyalty and shipping if/elif ladders then collapse into a lookup over tiers (**Decompose Conditional**).

## Feature Envy — minor
**Where:** `order.customer.loyalty_years`, `order.customer.email`, `order.items` and `item.type`/`item.price`
**Why it matters:** `process` reaches into `order`, `customer`, and `item` for their data. The loyalty discount rate really belongs to `Customer`, and per-item price belongs to `Item`.
**Fix:** **Move Method**: `customer.loyalty_discount()` and `item.discounted_price()` (or `order.subtotal()`). It also shortens the `order.customer.x` Message Chains.

## Other things worth flagging (not smells by name)
- **Float money:** `price * 0.9` and `total * 0.95` use floats, so rounding errors accumulate. Use `Decimal` or integer cents.
- **No error handling or atomicity:** If SMTP fails, the order is never saved. If the DB write fails, the customer already got a confirmation. Save first, then send the email, and handle failures (or queue the email).
- **Plain-text email with no subject/From headers:** the message is a bare string and `Total: {total}` is unformatted. Use `email.message.EmailMessage`.
- **Shipping depends on the discounted total**, which may or may not be intended. Confirm with the business rule.

## Suggested order of work
1. Remove the hardcoded credentials (security, do it today).
2. Extract Method on the five blocks, with a test around the pure pricing part first.
3. Inject the mailer and repository.
4. Replace the type chain with a table. Go to polymorphism only if types gain distinct behaviour.

The overall design isn't unreasonable for a first version. The main issue is that unrelated responsibilities live in one method, and that is straightforward to separate.

---
Reference files read: `references/code-smells.md`, `references/refactoring-techniques.md` (plus `SKILL.md`).
