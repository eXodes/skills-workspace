## Recommendation: Replace Type Code with State

**Smell:** Switch Statements (with Primitive Obsession underneath). The `status` string drives behavior in four methods, so every new status means four edits, and nothing tells you when you missed one.

**Why this technique, not the others**
- **Replace Type Code with Subclasses (ruled out):** `Order` already extends `BaseEntity`, and you can't change that. Worse, the status changes during the order's life, and an object can't change its class. `PaidOrder` can't turn into `ShippedOrder`.
- **Replace Type Code with Class (ruled out):** it only fits type codes that don't drive behavior. Yours do.
- **Replace Type Code with State/Strategy (fits):** it's built for exactly this case: the type code affects behavior, subclassing is blocked, and the value changes over time. Changing status means swapping a state object. Use **State** rather than Strategy, because the order moves itself between statuses (`new -> paid -> shipped`).

## Target structure

```
interface OrderState {
  cancel(order)
  ship(order)
  refund(order)
  canEdit(): bool
  name(): string        // the persisted string: 'new', 'paid', ...
}

class NewState, PaidState, ShippedState, CancelledState implements OrderState

class Order extends BaseEntity {
  status: string        // still the persisted column, unchanged
  cancel()  { state().cancel(this) }
  ship()    { state().ship(this) }
  refund()  { state().refund(this) }
  canEdit() { return state().canEdit() }
}
```

Make `OrderState` an interface (or abstract class) with **no default implementations**. A new status can't compile or instantiate until all four behaviors are written. That removes the "I keep missing one" problem. Don't add default bodies, or you bring the problem back.

**Keep the string column as the persisted form.** `BaseEntity` and the ORM keep seeing `status` as a string. The state object is derived from it (a small map `name -> state`) and never persisted itself. That means no schema change and no ORM changes.

## Steps (run the tests after each one)

1. **Pin current behavior first.** Write characterization tests: for every status, call `cancel()`, `ship()`, `refund()` and `canEdit()` and record the outcomes, including the ones that throw or do nothing. This is your safety net, because the refactoring must not change behavior.
2. **Self Encapsulate Field.** Route every read and write of `status` inside `Order` through a getter and setter. Don't touch the field directly anywhere else in the class. This gives you the one place to hook the state in.
3. **Create the `OrderState` interface and one empty class per status.** Add the `name -> state` lookup. Nothing calls them yet.
4. **Make the setter keep state in sync.** `setStatus(s)` sets the string and resolves the matching state object. Make it fail loudly on an unknown string. Also resolve the state lazily in a `state()` accessor, so an order loaded from the ORM without going through your setter still works.
5. **Move one method at a time, starting with the simplest (`canEdit()`).**
   - Copy each `if status == ...` branch body into the matching state class.
   - Replace the method body in `Order` with the delegation.
   - Run the tests.
   - Repeat for `cancel()`, `ship()`, `refund()`.
6. **Move transitions into the states.** Where a branch ends with `status = 'shipped'`, the state does `order.setStatus('shipped')` (or a transition helper on `Order`). Statuses now know their legal successors, which is the main point of State over Strategy.
7. **Delete the old conditionals.** Once all four methods delegate, remove the dead `if status ==` code. Grep for any other `status ==` comparisons elsewhere (reports, serializers, views) and either delegate those too or leave them if they are display-only.
8. **Add the next status the new way.** Add one class and one map entry. If you forgot a behavior, the compiler or abstract-method check tells you.

## Trade-offs
- **More classes:** four or five small classes in place of four branched methods. It pays off here because the status list keeps growing and the same four methods branch on it. With two or three stable statuses it would be overkill.
- **Order of the lookup:** the `name -> state` map is the one place that still lists every status. That's fine, and it is the single place to edit besides the new class.
- **If `BaseEntity` or the ORM serializes the whole object**, keep the state object out of the persisted fields (mark it transient or non-mapped).

## Also noticed
If the four methods share guard logic ("can't cancel after shipped"), put it in one state base class, not in `Order`. If your language has sum types or exhaustive pattern matching, a `switch` that the compiler checks for exhaustiveness is a lighter alternative to the State classes, but only if transitions stay simple.
