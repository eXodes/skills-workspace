## Recommendation: Replace Type Code with State/Strategy (ending in the State pattern)

**Smell:** Switch Statements, which also causes Shotgun Surgery. A new status means editing `cancel()`, `ship()`, `refund()` and `canEdit()`, and nothing tells you when you've missed one.

**Why not subclasses:** Replace Type Code with Subclasses is ruled out for two reasons.
- `Order` already extends `BaseEntity`, and you can't change that.
- The status changes during the order's life. An object can't change its own class.

So move the status into a separate object. `Order` holds a state object and delegates to it. Changing status means swapping that object. Because the states trigger the transitions ('new' to 'paid' to 'shipped'), this is State rather than Strategy.

### Target shape

```
class OrderState            // one method per status-dependent operation
  cancel(order), ship(order), refund(order), canEdit(order)

class NewState       extends OrderState { ... }
class PaidState      extends OrderState { ... }
class ShippedState   extends OrderState { ... }
class CancelledState extends OrderState { ... }

class Order extends BaseEntity {
  state: OrderState
  cancel()  { this.state.cancel(this) }
  ship()    { this.state.ship(this) }
  refund()  { this.state.refund(this) }
  canEdit() { return this.state.canEdit(this) }
}
```

Adding a status now means adding one class. If `OrderState` declares the methods abstract (or the interface requires them), the compiler or type checker rejects a state that skips one. That fixes the "I keep missing one" problem.

### Steps (run the tests after every step)

1. **Pin behavior first.** Write characterization tests for all four methods across all four statuses, including the transitions and the illegal cases (e.g. `ship()` on a cancelled order). Everything below depends on these.
2. **Self Encapsulate Field.** Make `status` private. Route every read and write through `getStatus()` and `setStatus()`, inside `Order` and in any outside caller. If the ORM persists `status` by column name, keep the string field as the persisted value and put the state object beside it. Don't change what gets stored.
3. **Create `OrderState` and one subclass per status.** Start them empty. Add a small factory, `stateFor(statusString)`, which is the only place that maps a string to a class. Have `Order` hold a `state` derived from `status`. Nothing delegates yet, so behavior is unchanged.
4. **Move one method at a time, starting with `canEdit()`.** It is a pure query, so it is the safest first move. For each method:
   - Copy the branch for each status into the matching state class.
   - Make `Order.canEdit()` delegate to `this.state.canEdit(this)`.
   - Run the tests.
   - Delete the old `if` chain for that method.
   Then repeat for `cancel()`, `ship()` and `refund()`. Do the mutating methods last.
5. **Move the transitions into the states.** Where a branch did `this.status = 'shipped'`, the state now calls `order.setState(new ShippedState())`. `setState` updates both the state object and the persisted `status` string, so the two can't drift apart. After this step the rest of the code never assigns `status` directly.
6. **Load path.** When the ORM hydrates an `Order` from the database, rebuild `state` from the stored string via `stateFor()`. This is the step most easily forgotten. Add a test that saves an order, reloads it, and checks that `canEdit()` and `ship()` still behave correctly.
7. **Clean up.** Remove any leftover status string comparisons (grep for `'paid'`, `'shipped'` and so on) and make `OrderState` methods abstract so omissions fail at compile or lint time.

### Trade-offs

- **More classes:** you go from one class to five. That is worth it here, because there are four operations, four statuses, and product keeps adding more. With two stable statuses it would be overkill, and a single lookup table would do.
- **Duplication across states:** several states will share behavior (e.g. `CancelledState` and `ShippedState` both refuse `cancel()`). Put the defaults in `OrderState` (e.g. "not allowed") and override only what differs.
- **Persistence:** the state objects are not persisted. The string is, so adding a status also means one entry in `stateFor()`.

### Alternative you could use if the states feel heavy

If the behavior is only "is this action allowed?", a table is lighter than classes: `allowedActions = { new: [...], paid: [...] }`. This works only while the branches are pure yes/no checks. Once `ship()` and `refund()` carry real, differing logic, State pays off.
