# Structural Patterns

How to assemble objects and classes into larger structures while keeping them flexible and efficient.

Contents: Adapter · Bridge · Composite · Decorator · Facade · Flyweight · Proxy

---

## Adapter
- **Intent:** let objects with incompatible interfaces collaborate. A translator between your code and a legacy or third-party class.
- **Use when:** you want to use an existing class whose interface does not match the rest of your code; or you want to reuse several subclasses lacking common functionality that cannot be added to the superclass.
- **Implement:** you need a client interface and a service class you cannot change; make an adapter implementing the client interface, holding a reference to the service (usually passed to its constructor), translating each call and converting data formats; clients work only through the client interface, so adapters can be added without breaking them.
- **Pros:** Single Responsibility (conversion separated from business logic); Open/Closed.
- **Cons:** extra interfaces and classes; sometimes simpler to change the service class.
- **Related:** Bridge is designed up front, Adapter is applied to an existing app. Adapter changes the interface; Decorator keeps or extends it; Proxy keeps it. Facade defines a new interface for a whole subsystem; Adapter wraps one object. Adapter, Proxy and Decorator are all wrappers with different intents.

## Bridge
- **Intent:** split a large class, or a set of closely related classes, into two hierarchies (abstraction and implementation) that can evolve independently.
- **Use when:**
  - a class combines several orthogonal dimensions (shape and color; UI and operating system; business logic and database), so subclass combinations explode;
  - you need to switch implementations at runtime;
  - you want to extend a class in several independent dimensions.
- **Implement:** identify the orthogonal dimensions; define the client-facing operations in the abstraction; define what the abstraction needs in the implementation interface; write concrete implementations; give the abstraction a reference to the implementation and delegate to it; extend the abstraction with refined variants; the client passes an implementation into the abstraction's constructor.
- **Pros:** platform-independent classes; client sees only high-level abstractions; Open/Closed and Single Responsibility.
- **Cons:** overkill for a highly cohesive class.
- **Related:** Bridge, State, Strategy (and somewhat Adapter) share a structure of composition and delegation, but solve different problems. Bridge is designed up front; Adapter is retrofitted. Abstract Factory can create the right implementation and hide it from the abstraction. Builder can use the abstraction as director with builders as implementations.

## Composite
- **Intent:** compose objects into trees and treat individual objects and groups uniformly.
- **Use when:** the model is a tree (boxes containing items and other boxes; menus containing items and submenus); you want clients to treat simple and complex elements the same way.
- **Implement:** represent the model as leaves and containers; declare a component interface with operations meaningful to both; leaves implement them; containers hold an array of components (of the interface type, so they can hold leaves and containers) and delegate to children, aggregating results; add child management methods (add/remove) in the container, or in the interface if you want uniformity.
- **Pros:** work with trees via polymorphism and recursion; Open/Closed for new element types.
- **Cons:** hard to define one common interface when classes differ a lot; over-generalizing the interface hurts clarity.
- **Related:** Builder constructs composites recursively. Chain of Responsibility pairs with it (leaf passes requests up to parents). Iterator traverses it; Visitor runs operations across it; leaves can be Flyweights. Decorator has a similar recursive structure but one child and adds responsibilities; Composite sums results of its children.

## Decorator
- **Intent:** attach new behavior to objects by wrapping them in objects that contain the behavior.
- **Use when:** you need to add responsibilities at runtime without breaking code that uses the objects; or extending via inheritance is awkward or impossible (final classes); or inheritance would explode into combinations (notifications by email, SMS, chat).
- **Implement:** make sure the domain fits a base component with layers; define the component interface; create a base decorator holding a wrapped component of the interface type and delegating everything to it; concrete decorators override methods, doing their work before or after calling the wrapped object; the client composes the stack.
- **Pros:** extend behavior without subclassing; add or remove responsibilities at runtime; combine behaviors by stacking; Single Responsibility.
- **Cons:** hard to remove a specific wrapper from the middle of the stack; behavior can depend on stack order; initial layered configuration code looks ugly.
- **Related:** Decorator changes responsibilities, Proxy controls access, Adapter changes the interface. Composite and Decorator have similar recursive structure; a decorator is a composite with one child that adds responsibilities. Strategy changes the object's guts; Decorator changes its skin. Chain of Responsibility and Decorator are similar; handlers may stop the request, decorators cannot break the flow.

## Facade
- **Intent:** provide a simplified interface to a library, framework or complex set of classes.
- **Use when:** you need a limited, straightforward interface to a complex subsystem; or you want to structure a subsystem into layers, with facades as entry points that reduce coupling.
- **Implement:** check whether a simpler interface than the subsystem's is possible; declare it in a new facade class that redirects calls to the right subsystem objects (and initializes them); make all client code use the facade; if the facade grows too big, extract part of it into a second, more refined facade.
- **Pros:** isolates code from subsystem complexity.
- **Cons:** can become a god object coupled to every class.
- **Related:** Facade gives a new interface; Adapter makes an existing one usable. Mediator also centralizes, but it coordinates communication among colleagues who know it; a facade does not add functionality and subsystem classes do not know it exists. A Facade is often a Singleton. Similar to Proxy in that both front a complex entity, but a Proxy has the same interface as its service. Abstract Factory can replace a Facade when you only want to hide object creation.

## Flyweight
- **Intent:** fit more objects in memory by sharing common state between objects instead of keeping all data in each one.
- **Use when:** the program must support a huge number of similar objects that barely fit in RAM and contain duplicated state that can be extracted and shared.
- **Implement:** split fields into intrinsic state (constant, shareable, held by the flyweight) and extrinsic state (varies per use, passed in by the client); keep the flyweight immutable; use a factory to return existing flyweights; the client stores extrinsic state (or a context object holds it with a reference to a flyweight).
- **Pros:** big RAM savings.
- **Cons:** trades RAM for CPU when context must be recomputed; code gets more complicated and surprising to new teammates.
- **Related:** shared leaves of a Composite tree can be flyweights. Facade makes one object representing a subsystem, Flyweight makes many small objects. Not a Singleton: many instances and immutable.

## Proxy
- **Intent:** provide a substitute or placeholder that controls access to another object, allowing work before or after the request reaches the original.
- **Use when:**
  - lazy initialization (virtual proxy): a heavy service should only start when needed;
  - access control (protection proxy);
  - local execution of a remote service (remote proxy);
  - logging requests, caching results (caching proxy), or smart references that release the object when no clients remain.
- **Implement:** define a service interface (or make the proxy a subclass of the service); create the proxy with a reference to the service (created by the proxy or passed in); implement proxy methods to do the extra work, then delegate; consider a creation method that returns either a proxy or the real service.
- **Pros:** control the service without clients knowing; manage its lifecycle; works even if the service is not ready; Open/Closed.
- **Cons:** more classes; responses may be delayed.
- **Related:** Proxy keeps the interface; Adapter changes it; Decorator enhances it. Decorator and Proxy are structurally alike, but a proxy usually manages its service's lifecycle itself while decorators are composed by the client.
