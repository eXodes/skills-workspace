# Replace the status branches with the State pattern (composition, not subclassing Order)

## Why not subclasses of Order

Subclassing (`PaidOrder extends Order`) fails for two reasons:

- Status changes during the order's life, and an object can't change its class.
- `Order` already extends `BaseEntity` (the shared ORM layer). Subclasses per status would fight the ORM's hydration and persistence.

So keep `Order` as the single entity, keep persisting `status` as a plain string, and move the behavior into small state objects that `Order` delegates to.

## Target shape

```ts
interface OrderState {
  cancel(order: Order): void;
  ship(order: Order): void;
  refund(order: Order): void;
  canEdit(): boolean;
}

class NewState implements OrderState { /* ... */ }
class PaidState implements OrderState { /* ... */ }
class ShippedState implements OrderState { /* ... */ }
class CancelledState implements OrderState { /* ... */ }

const states: Record<OrderStatus, OrderState> = {
  new: new NewState(),
  paid: new PaidState(),
  shipped: new ShippedState(),
  cancelled: new CancelledState(),
};

class Order extends BaseEntity {
  status: OrderStatus;                  // still the persisted column
  private get state() { return states[this.status]; }

  cancel() { this.state.cancel(this); }
  ship()   { this.state.ship(this); }
  refund() { this.state.refund(this); }
  canEdit() { return this.state.canEdit(); }

  transitionTo(next: OrderStatus) { this.status = next; }
}
```

Key points:

- The ORM only ever sees the `status` string. The state objects are stateless singletons, derived from the string, so nothing new needs to be mapped or saved.
- Transitions live in the states (`PaidState.ship` calls `order.transitionTo('shipped')`), so each state owns "what can happen next".
- `Record<OrderStatus, OrderState>` plus a union type for `OrderStatus` makes a missing entry a compile error. In dynamic languages, throw on unknown status in the lookup.

## Safe order of steps

1. **Pin current behavior with tests.** Write characterization tests for `cancel()`, `ship()`, `refund()` and `canEdit()` for every status, including the "illegal" combinations (what happens today when you ship a cancelled order: throw, no-op, silently succeed?). Don't change behavior in this refactor. Make the tests pass first.
2. **Type the status.** Turn the free string into a union/enum (`'new' | 'paid' | 'shipped' | 'cancelled'`). Fix any typos this exposes. No behavior change.
3. **Introduce the `OrderState` interface and one class per status, empty or delegating.** Initially each state method can just contain a copy of that status's branch from the old method. Nothing calls them yet.
4. **Add the lookup and the `state` getter on `Order`.** Still unused.
5. **Migrate one method at a time**, starting with the simplest (`canEdit`). Replace the body with `return this.state.canEdit()`, run the tests, commit. Repeat for `cancel`, `ship`, `refund`. Each step is small and revertable.
6. **Move transitions into the states.** Replace direct `this.status = 'x'` assignments scattered through `Order` and its callers with `transitionTo()` called from the state that owns the transition. Grep for writes to `status` outside `Order` and route those through the same method.
7. **Delete the old `if status ==` branches** once nothing references them. Grep for any remaining comparisons against status strings (other services, serializers, UI) and decide per case: ask the state (`order.canEdit()`) or leave it if it's genuinely a query/display concern.
8. **Add the guard that fixes your original problem.** The `Record<OrderStatus, OrderState>` map (or an exhaustiveness check) means adding a status like `'refunded'` fails to compile until you add its state class, and the interface forces you to implement all four methods. Optionally add a test that iterates every status and calls every method, so nothing can be missed.

## Adding a status afterward

New status = one new class + one map entry. The compiler walks you through every method. No hunting through four methods.

## Things to watch

- **Duplicate behavior across states.** If `NewState` and `PaidState` share the same `cancel`, extract a small base class or helper rather than copy-pasting. Don't build a deep hierarchy up front, wait until duplication actually shows up.
- **Don't over-engineer if it stays small.** With four statuses and four methods, a lighter alternative is a transition/permission table (`const rules = { new: { cancel: ..., ship: ... } }`). State classes pay off when each status has real, differing behavior. If most cells are "not allowed", a table is shorter. Either way the win is the same: one place per status, and compile-time exhaustiveness.
- **Persistence.** Because the stored value is still the status string, no migration is needed. Don't store the state object on the entity.
- **Concurrency.** Transitions are still read-modify-write on the row. If two requests can race (ship vs. cancel), add optimistic locking or a conditional update (`WHERE status = 'paid'`). That's independent of this refactor but easy to forget.
