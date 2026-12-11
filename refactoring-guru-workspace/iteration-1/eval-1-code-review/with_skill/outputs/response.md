`process` does five jobs in one 50-line method: item pricing, loyalty discount, shipping, email, and persistence. Two problems matter most. A third needs fixing today, and it isn't a design issue.

## Hardcoded credentials (significant)
**Where:** `server.login('user@example.com', 'password123')`, plus the SMTP host and DB path
**Why it hurts:** the password is in source control, and every environment (dev, staging, prod) would send real mail from the same account. This is a security problem more than a structural one.
**Fix:** move the SMTP host, user, and password and the DB path into environment variables or config. Rotate that password, since it is already in your history.

## Long Method / Large Class, Divergent Change (significant)
**Where:** `OrderProcessor.process`
**Why it hurts:** a change to the email text, the database, the shipping tiers, or a product discount all edit the same method. You also can't test pricing without a live SMTP server and a SQLite file, because `process` sends and saves as it computes.
**Fix:** **Extract Method**, one step at a time, running tests after each. If you have none, write one that asserts the current `total` for a few orders first.
1. `_item_total(item)`: the `for` body.
2. `_apply_loyalty(total, customer)`: the loyalty block.
3. `_shipping(total)`: the shipping tiers.
4. `_send_confirmation(order, total)` and `_save(order, total)`: the I/O blocks.

`process` then reads as the workflow:

```python
def process(self, order):
    subtotal = sum(self._item_total(i) for i in order.items)
    total = self._apply_loyalty(subtotal, order.customer)
    total += self._shipping(total)
    self._save(order, total)
    self._send_confirmation(order, total)
    return total
```

Once the I/O methods are extracted, **Extract Class** them into `OrderMailer` and `OrderRepository`. Pass them to `OrderProcessor.__init__`. Pricing then runs in tests with no network or disk, and you can swap SQLite or SMTP without touching the pricing rules.

I put `_save` before `_send_confirmation` on purpose. The original emails first, so if the insert fails the customer already has an "Order confirmed!" message for an order that was never stored. That is a behavior change, so make it separately from the refactoring and say so in the commit.

## Switch Statements on type (minor)
**Where:** the `if item.type == ...` chain
**Why it hurts:** each new category adds a branch to a method that also does everything else. The `food` and `else` branches are identical, so one of them is redundant. The nested electronics condition makes the chain harder to scan.
**Fix:** after extracting `_item_total`, use **Substitute Algorithm** to swap the chain for a rate table (this also removes the duplicate `food`/`else` branches):

```python
RATES = {'book': 0.90, 'clothing': 0.80}  # default 1.0 covers food and unknown types

def _item_total(self, item):
    if item.type == 'electronics':
        return item.price * (0.85 if item.price > 1000 else 0.95)
    return item.price * RATES.get(item.type, 1.0)
```

**I would not go to Replace Conditional with Polymorphism or Strategy here.** The chain exists in one place, with four stable cases. A class per product type is more machinery than this logic justifies. Revisit it if the same type check starts showing up in other methods (shipping by type, tax by type), or if the rules grow past a rate and one threshold.

## Also noticed
- **Money as `float`**: `0.85`-style multiplication will drift by fractions of a cent, and `f'Total: {total}'` can print `104.99000000000001`. Use `decimal.Decimal` or integer cents, and format the amount in the email.
- **Imports inside the method**: move `smtplib` and `sqlite3` to the top of the module. They'll move into the extracted classes anyway.
- **Resource cleanup**: if `sendmail` or `execute` raises, the SMTP and DB connections never close. Use `with` / `try...finally` (`contextlib.closing` for sqlite3).
- **Shipping is computed on the post-discount total.** That may be intended. If so, name it in a comment or the method, since it's easy to read as a bug.
- **Magic numbers** (`5`, `2`, `0.95`, `0.97`, `500`, `100`, `12.99`): the tier boundaries are business rules. Once they're in `_apply_loyalty` and `_shipping`, a small tuple table of `(threshold, value)` keeps them in one place.

**Order of work:** secrets first (a ten-minute fix), then the extractions with a characterization test, then the I/O classes. Skip the polymorphism.
