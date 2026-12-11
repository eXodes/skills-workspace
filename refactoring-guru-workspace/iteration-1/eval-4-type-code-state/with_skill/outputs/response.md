## Switch Statements on a type code (significant)

**Where:** `Order.cancel()`, `ship()`, `refund()`, `canEdit()`, all branching on `status`.

**Why it hurts:** every new status means editing four methods, and nothing tells you when you missed one. A typo like `'Paid'` vs `'paid'` silently runs the wrong branch.

**Fix: Replace Type Code with State/Strategy** (the State pattern).

Why not the other options:
- **Replace Type Code with Subclasses** (`PaidOrder`, `ShippedOrder`, ...) is ruled out twice. `Order` already extends `BaseEntity`, which you can't change. And `status` changes during the order's life, while an object can't change its class.
- **Replace Type Code with Class** only fits type codes that don't drive behavior. Yours do.
- State rather than Strategy: the order moves itself through its life (`new` -> `paid` -> `shipped`), so the states own the transitions.

## Target shape

```
class OrderState            // interface: cancel(order), ship(order), refund(order), canEdit()
class NewState      implements OrderState
class PaidState     implements OrderState
class ShippedState  implements OrderState
class CancelledState implements OrderState

class Order extends BaseEntity {
  private state: OrderState
  cancel()  { this.state.cancel(this) }
  ship()    { this.state.ship(this) }
  refund()  { this.state.refund(this) }
  canEdit() { return this.state.canEdit() }
  // transitions: state calls order.setState(new PaidState()) etc.
}
```

`Order` keeps its parent and holds a state object (composition), so the `BaseEntity` constraint doesn't matter. Adding a status becomes one new class, and the interface forces you to implement every method, so you can't miss one.

## Steps (run tests after each one)

1. **Pin behavior first.** Write characterization tests for all four methods in every current status, including the illegal combinations (what does `ship()` do on a cancelled order today: throw, no-op?). These tests are your safety net.
2. **Self Encapsulate Field.** Route every read and write of `status` through a getter and setter, inside `Order` and in any outside callers. Now there is one place to change.
3. **Persistence check.** `BaseEntity` and the ORM probably persist the `status` string. Keep the string column as the stored value and convert at the boundary: `statusString -> OrderState` on load, `OrderState -> string` on save. Don't change the schema.
4. **Create the `OrderState` interface** with the four methods, plus one empty-behavior class per status. Add a factory `stateFor(statusString)` as the only place that maps strings to state classes. Make it throw on unknown values.
5. **Add the `state` field** next to `status`. Have the setter keep both in sync. Nothing delegates yet, so behavior is unchanged.
6. **Move one method at a time.** Take `canEdit()` first (simplest, no side effects). Copy each `if status == X` branch body into `XState.canEdit()`, make `Order.canEdit()` delegate, run tests. Repeat for `cancel()`, `ship()`, `refund()`.
7. **Move transitions into the states.** Where a branch did `this.status = 'paid'`, the state now calls `order.setState(new PaidState())`. Run tests.
8. **Delete the old branches and the raw `status` field** once nothing reads it. Keep only the string serialization from step 3.
9. **Prove the payoff.** Add the next real status as a new state class and confirm no existing method needed editing.

## Trade-offs

- Four statuses become four classes plus an interface. That is more files for a small machine, but it pays off because the status list keeps growing and you already miss branches.
- If the states end up almost identical, use a base `OrderState` with default implementations (for example, throw "not allowed in this state") so each state only overrides what it supports.
- Lighter option if state classes feel heavy: a lookup table (status -> handlers) that fails loudly when a status has no entry. It fixes the "missed one" problem but doesn't give you per-state encapsulation or transitions.

## Also noticed

Check whether any code outside `Order` still compares `order.status == 'paid'`. Those are the same smell leaking out. Replace them with queries on the order (`order.canEdit()`, `order.isPaid()`) as part of step 2.
