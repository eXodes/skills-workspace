# Restructuring Order status handling

## Recommendation: State pattern, composed (not inherited)

The status changes over the order's life, and `BaseEntity` is fixed. That rules out subclassing `Order` per status (`PaidOrder`, `ShippedOrder`). An object can't change its class, and the ORM would need to know which class to hydrate.

Keep `Order` as the single entity. Persist `status` as the same string, and delegate behaviour to a state object looked up from it.

```ts
interface OrderState {
  readonly name: Status;
  cancel(order: Order): void;
  ship(order: Order): void;
  refund(order: Order): void;
  canEdit(): boolean;
}

class NewState implements OrderState { /* ... */ }
class PaidState implements OrderState { /* ... */ }
class ShippedState implements OrderState { /* ... */ }
class CancelledState implements OrderState { /* ... */ }

const states: Record<Status, OrderState> = {
  new: new NewState(),
  paid: new PaidState(),
  shipped: new ShippedState(),
  cancelled: new CancelledState(),
};

class Order extends BaseEntity {
  status: Status; // still the persisted column, unchanged

  private get state() { return states[this.status]; }

  cancel()  { this.state.cancel(this); }
  ship()    { this.state.ship(this); }
  refund()  { this.state.refund(this); }
  canEdit() { return this.state.canEdit(); }

  transitionTo(next: Status) { this.status = next; } // single place status is written
}
```

Why this shape:
- **The ORM layer is untouched.** The DB column stays a string, and `Order` still extends `BaseEntity`. Only behaviour moves out.
- **State objects are stateless**, so they are shared singletons. Nothing extra to persist or hydrate.
- **Transitions live in the states.** For example, `PaidState.cancel()` refunds and then calls `order.transitionTo('cancelled')`. Today's scattered `status = ...` assignments become one visible flow.
- **Adding a status becomes one new class plus one map entry.** If `states` is typed `Record<Status, OrderState>`, the compiler fails the build when you add a status and forget to register it. That fixes the "I keep missing one" problem.

### Lighter alternative

If the logic per branch is tiny (a few lines each), a full class per state is overkill. Use a lookup table of rules:

```ts
const rules: Record<Status, { canEdit: boolean; canCancel: boolean; canShip: boolean; canRefund: boolean }> = { ... };
```

The same `Record<Status, ...>` exhaustiveness guarantee applies. Pick this if the states differ mostly in *whether* an action is allowed. Pick State classes if they differ in *what* the action does.

## Safe order of steps

1. **Pin down current behaviour with tests first.**
   Write characterization tests for all four methods across all four statuses (16 cases, plus the invalid-transition cases). Assert whatever the code does today, including odd results. Run them green. They are your safety net for every later step.

2. **Make `status` a closed type.**
   Replace the free `string` with a union (`'new' | 'paid' | 'shipped' | 'cancelled'`) or an enum. Keep the same persisted values. This surfaces typos and unexpected values now. Check the data for rows that don't match, because the old code silently tolerated them.

3. **Route all status writes through one method.**
   Add `transitionTo(next)` and replace every direct `order.status = ...` with it. Do this before introducing states. You get one choke point for logging and for later transition validation, and no behaviour changes yet. Tests stay green.

4. **Introduce the `OrderState` interface and the `states` map, with one state, delegated.**
   Start with the simplest status (`cancelled`). Create `CancelledState` by moving that status's branch bodies out of the four methods. In each method, delegate to the state for that status and leave the `if` chain for the rest. Run the tests. Commit.

5. **Migrate the remaining statuses one at a time.**
   Do `shipped`, then `paid`, then `new`. Move the branch bodies, run the tests, and commit after each. Each commit is small and revertible. Don't batch them.

6. **Delete the `if` chains.**
   Once every status has a state, the methods are one-line delegations. Remove the dead branches and any fallthrough `else`. Decide explicitly what an unsupported action does (throw an `InvalidTransitionError`). Prefer an explicit throw over a silent no-op, unless existing behaviour depends on the no-op, in which case keep it and note it.

7. **Lock in exhaustiveness.**
   Make sure `states` is typed `Record<Status, OrderState>` (or use a `never` check in a switch). Adding a status then fails to compile until it is handled everywhere.

8. **Add a test per state, and a test that every `Status` has a registered state.**
   The old 16-case characterization tests can become the per-state tests. The completeness test catches a status added to the type but not to the map in plain JS or loose-typing contexts.

9. **Rehearse the next product request.**
   Add a throwaway status (for example `'on_hold'`) and see that the compiler points to exactly what's missing. Then remove it, or ship it if product wants it.

## Pitfalls to watch

- **Hydration.** The ORM loads `status` as a string. Never cache the state object on the entity, or it can go stale or leak into serialization. Derive it from `status` on each call, as above.
- **Don't let states reach into persistence.** States should mutate the order through `transitionTo` and domain methods only. Keep saving in the caller or service.
- **Transition rules stay in one place.** If you also need to know "which transitions are legal" (for the UI, for example), expose `allowedActions` on the state rather than re-deriving it in the UI.
- **Don't subclass `Order` per status.** It is tempting, but it fights the ORM and doesn't handle runtime status changes.
