# Pattern Selection Guide

How to go from a symptom or need to a pattern, how to tell look-alikes apart, and when a pattern is the wrong tool.

Contents: Symptom to pattern · Look-alikes · Refactoring technique versus pattern · When not to use a pattern · Combinations

## Symptom to pattern

| What you are facing | Candidates |
|---|---|
| Creation code scattered or tied to concrete classes | Factory Method; Abstract Factory (families that must match) |
| Constructor with many optional parameters | Builder |
| Need copies of objects whose classes you do not know | Prototype |
| Exactly one shared instance seems required | Singleton (check whether dependency injection is enough) |
| Third-party or legacy class has the wrong interface | Adapter |
| Class explodes along two independent dimensions | Bridge |
| Tree of parts treated like single parts | Composite |
| Add optional behaviors in combinations at runtime | Decorator |
| Client juggles many subsystem classes | Facade |
| Millions of near-identical objects eat memory | Flyweight |
| Need lazy loading, access control, caching or logging around an object | Proxy |
| Request must pass through several possible handlers | Chain of Responsibility |
| Operations need queueing, undo, logging or scheduling | Command (plus Memento for undo) |
| Traversal logic duplicated or collection internals exposed | Iterator |
| Many components tangled with each other | Mediator |
| Need snapshot and rollback of an object | Memento |
| Many objects must react when one changes | Observer |
| Behavior depends on a mode, with big conditionals and transitions | State |
| Several algorithms for one task, switched by condition | Strategy |
| Same algorithm skeleton, different steps, in several classes | Template Method |
| New operations over a stable set of classes, without editing them | Visitor |
| Repeated `if (x == null)` handling | Introduce Null Object (technique) |

## Look-alikes

- **Strategy vs State:** same structure. In State the states know each other and swap themselves in; in Strategy the client picks the algorithm and strategies are independent.
- **Strategy vs Template Method:** Strategy uses composition and varies at runtime for the whole algorithm; Template Method uses inheritance, fixes the skeleton, varies steps, chosen at compile time.
- **Adapter vs Decorator vs Proxy vs Facade:** Adapter changes the interface to a compatible one; Decorator keeps or extends it and adds behavior; Proxy keeps it and controls access; Facade defines a new, simpler interface to many objects.
- **Decorator vs Composite:** both wrap recursively; Decorator has one child and adds responsibility, Composite has many children and aggregates.
- **Decorator vs Chain of Responsibility:** handlers can stop a request, decorators cannot break the flow.
- **Command vs Strategy:** Command makes an operation an object to defer, queue or undo; Strategy supplies alternative ways to do one thing.
- **Mediator vs Observer vs Facade:** Mediator centralizes two-way collaboration among colleagues; Observer is a one-way publish/subscribe; Facade simplifies access to a subsystem that does not know about it.
- **Factory Method vs Abstract Factory vs Builder vs Prototype:** one product by subclass choice; a family of matching products; one complex product assembled in steps; products created by cloning.
- **Bridge vs Adapter:** Bridge is designed up front to let two hierarchies vary; Adapter is applied afterward to make existing things fit.
- **Flyweight vs Singleton:** Flyweight has many immutable shared instances; Singleton has one, often mutable.
- **Visitor vs polymorphism:** Visitor wins only when operations change often and the class set rarely does. Adding a class means updating every visitor.

## Refactoring technique versus pattern

- A **localized** smell (long method, duplicated fragment, tangled condition, bad name) → a technique. No pattern needed.
- A **structural** need (behavior must vary at runtime, creation must be decoupled, an operation must be queued or undone) → a pattern.
- Many pattern introductions are the end of a refactoring chain: Extract Method and Move Method, then Replace Type Code with State/Strategy, then State or Strategy. Form Template Method leads to Template Method. Replace Inheritance with Delegation can land on Strategy. Duplicate Observed Data lands on Observer. Replace Constructor with Factory Method leads to Factory Method.
- Refactor first to clean the code, then introduce the pattern into code whose seams are visible.

## When not to use a pattern

- A switch or if-chain in one place with two or three stable cases does not need Strategy, State or polymorphism.
- Single implementation behind an interface, factory producing one product, or builder for three fields: ceremony without payoff.
- Singleton for convenience hides dependencies and makes tests hard; prefer passing the object in.
- A pattern forced onto code that works adds classes and indirection. The question is always whether the change you expect is made easier. If the change you fear will not come, do not build for it.
- Modern languages absorb some patterns: functions as values replace simple Strategy and Command; iterators, generators and pattern matching replace hand-written Iterator and sometimes Visitor.

## Combinations that recur

- Command + Memento: undo (commands perform, mementos restore).
- Composite + Iterator or Visitor: traversal and operations over a tree.
- Composite + Flyweight: share leaf state.
- Composite + Chain of Responsibility: requests bubble up the tree.
- Abstract Factory + Bridge: factory picks the implementation behind the abstraction.
- Factory Method + Iterator: collections return their own iterator type.
- Builder + Composite: builder assembles the tree.
- Decorator + Strategy, Proxy + Singleton, Facade + Singleton are all common.
