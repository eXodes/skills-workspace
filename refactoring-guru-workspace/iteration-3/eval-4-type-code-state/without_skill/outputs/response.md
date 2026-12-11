## Recommendation: State pattern (composition, not subclassing)

Status changes during the order's life, and you can't change `BaseEntity`. That rules out "one subclass per status" (Replace Type Code with Subclasses), because an object can't change its class. Use **Replace Type Code with State/Strategy**: keep the `status` string as the persisted field, and delegate behavior to a small state object chosen from that string.

Order keeps extending BaseEntity. Nothing in the ORM layer changes, and the DB column stays a string.

## Target shape (TypeScript-flavored)

```ts
interface OrderState {
  readonly name: Status;
  cancel(order: Order): void;
  ship(order: Order): void;
  refund(order: Order): void;
  canEdit(): boolean;
}

abstract class BaseState implements OrderState {
  abstract readonly name: Status;
  cancel(o: Order): void { throw new IllegalTransition(this.name, 'cancel'); }
  ship(o: Order): void   { throw new IllegalTransition(this.name, 'ship'); }
  refund(o: Order): void { throw new IllegalTransition(this.name, 'refund'); }
  canEdit(): boolean { return false; }
}

class NewState extends BaseState {
  name = 'new' as const;
  cancel(o) { o.status = 'cancelled'; }
  canEdit() { return true; }
}
class PaidState extends BaseState {
  name = 'paid' as const;
  ship(o)   { o.status = 'shipped'; }
  cancel(o) { o.status = 'cancelled'; /* plus refund side effects */ }
}
class ShippedState extends BaseState { name = 'shipped' as const; refund(o) { /* ... */ } }
class CancelledState extends BaseState { name = 'cancelled' as const; }

const STATES: Record<Status, OrderState> = {
  new: new NewState(), paid: new PaidState(),
  shipped: new ShippedState(), cancelled: new CancelledState(),
};

class Order extends BaseEntity {
  status: Status;                       // still the persisted string
  private get state() { return STATES[this.status]; }

  cancel() { this.state.cancel(this); }
  ship()   { this.state.ship(this); }
  refund() { this.state.refund(this); }
  canEdit() { return this.state.canEdit(); }
}
```

Key points:
- **The string stays the source of truth.** The state is derived from it on each call (no cached state object to go stale, nothing extra to persist, and hydration from the ORM just works).
- **State objects are stateless singletons**, so there is no allocation cost. If a state needs order data, it gets the `Order` passed in.
- **Transitions live in the state.** Each state sets `order.status` itself, so the legal-transitions map is visible in one place per state.
- **Defaults live in `BaseState`.** A new status only has to override what is actually allowed. Anything else fails loudly with an "illegal transition" error instead of silently falling through an `if` chain.

## Why this fixes "I keep missing one"

Today the unit of change is a method, so a new status touches 4 methods. After the refactor the unit of change is a status: add one class plus one entry in `STATES`. If `STATES` is typed as `Record<Status, OrderState>`, adding a value to the `Status` union without adding its state is a **compile error**. In a language without exhaustive checks, add a test that asserts every known status has a registered state.

## Safe order of steps

Each step is a separate commit and the tests stay green throughout.

1. **Pin current behavior with characterization tests.** For every status x every operation (`cancel`, `ship`, `refund`, `canEdit`), record the current result: new status, side effects, or the exception thrown. This is 4x4 = 16 cases, and it is your safety net. Include the "weird" cases (for example refund on `new`), since the refactor must preserve them unless you decide otherwise.
2. **Introduce a `Status` union/enum for the four strings** (if you don't have one). Replace the string literals in the `if` branches with it. This is a Replace Magic Literal step with no behavior change, and it enables the exhaustiveness check later.
3. **Create the `OrderState` interface and `BaseState` with the throwing defaults, plus the `STATES` registry.** Nothing uses them yet.
4. **Write one state class per status, copying each branch body out of the four methods.** Do not delete the old code yet. Only move logic, and don't "fix" anything in this step.
5. **Switch one method at a time.** Start with `canEdit()` (pure, no side effects), then `cancel()`, `ship()`, `refund()`. In each, replace the `if/switch` with `return this.state.method(this)`. Run the characterization tests after each one. Delete the old branches as you go.
6. **Route all status writes through the transitions.** Grep for direct `order.status = ...` assignments outside the state classes (services, controllers, migrations scripts). Either move them into state methods or, where it is legitimate (rehydration, admin tooling), leave them and note it. This stops the old scattered-logic problem from coming back through the side door.
7. **Add the exhaustiveness guard.** Use `Record<Status, OrderState>` (compile time) and/or a test iterating over all statuses.
8. **Add the next status the way product would.** Do a dry run with a real or fake new status (for example `'refunded'`) to prove it takes one new class and one registry line. Then remove the dry-run status, or keep it if it is real.

## Things to watch

- **Don't add a persisted `state` field to the entity.** It would be a second source of truth that can disagree with `status`, and it would need an ORM mapping you don't control.
- **Don't subclass `Order` per status.** The ORM would need a discriminator mapping, and the object can't change class when `status` changes.
- **If transitions get complex** (guards, audit logging, events on every change), centralize them in a single `transition(order, to)` method instead of each state mutating `order.status` directly. That is the only extra structure worth adding, and only when you need it.
- **If you only have these four statuses and they rarely change,** a lighter alternative is a single transition/permission table (`{ new: { cancel: ..., canEdit: true }, ... }`). The state classes pay off once branches carry real logic or side effects, which `cancel`/`refund` likely do.
