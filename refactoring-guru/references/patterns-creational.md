# Creational Patterns

Mechanisms for creating objects that increase flexibility and reuse of existing code.

Contents: Factory Method · Abstract Factory · Builder · Prototype · Singleton

Many designs start with Factory Method (simple, customizable via subclasses) and evolve toward Abstract Factory, Prototype or Builder (more flexible, more complex).

---

## Factory Method
- **Intent:** define an interface for creating an object in a superclass, and let subclasses decide which class to instantiate.
- **Use when:**
  - you do not know beforehand the exact types and dependencies of the objects your code works with;
  - you want library or framework users to extend its internal components (route creation through one overridable method);
  - you want to reuse existing objects (pool, cache) instead of rebuilding them each time.
- **Implement:** give all products one interface; add a factory method in the creator returning that interface; replace direct constructor calls in the creator with the factory method; create creator subclasses that override it per product; if a creator has several factory-method variants, a parameter can select the product; the base method may become abstract or keep a default.
- **Pros:** creator is decoupled from concrete products; Single Responsibility (creation in one place); Open/Closed (new products without touching clients).
- **Cons:** many new subclasses. Best case is adding it to an existing creator hierarchy.
- **Related:** Abstract Factory is often built from factory methods. Template Method is a generalization of Factory Method, and a factory method often serves as a step inside a template method. Pairs with Iterator (collections return their own iterator types). Prototype avoids subclassing but needs initialization of cloned objects.

## Abstract Factory
- **Intent:** produce families of related objects without specifying their concrete classes.
- **Use when:** code works with multiple families of related products (for example UI elements per operating system, furniture per style) and must not depend on concrete classes or mix variants. Consider it when a class has several factory methods that blur its main responsibility.
- **Implement:** map product types against variants in a matrix; declare an abstract interface per product type and have every variant implement it; declare the abstract factory with a creation method per product type; implement one concrete factory per variant; instantiate the right factory once at startup from config or environment and pass it to client code; replace direct constructor calls with factory calls.
- **Pros:** products from one factory are guaranteed compatible; no coupling to concrete products; Single Responsibility; Open/Closed (new variants).
- **Cons:** lots of interfaces and classes; adding a new product *type* means changing every factory.
- **Related:** built from factory methods, or from Prototype. Builder assembles a product step by step and returns it at the end; Abstract Factory returns products immediately. Can hide subsystem object creation as an alternative to Facade. Concrete factories are often Singletons.

## Builder
- **Intent:** construct complex objects step by step, producing different representations with the same construction code.
- **Use when:**
  - you face a telescoping constructor (ten optional parameters, many overloads);
  - the same construction process must produce different representations (a house in stone or wood);
  - you need to build composite trees or other complex objects step by step, possibly recursively.
- **Implement:** define the common construction steps; declare them in a builder interface; one concrete builder per representation, each with a method to fetch the result (not in the interface, because products may share no common interface); optionally add a director class that fixes the order of steps for reuse; client creates a builder, passes it to the director (or calls steps itself), and gets the product from the builder.
- **Pros:** step-by-step, deferred or recursive construction; reuse of construction code across representations; Single Responsibility (construction isolated from business logic).
- **Cons:** more classes overall.
- **Related:** often evolves from Factory Method. Builds Composite trees well since steps can recurse. Can be implemented as a Singleton.

## Prototype
- **Intent:** copy existing objects without depending on their classes.
- **Use when:** code must copy objects whose concrete classes are unknown (third-party objects behind an interface); or many subclasses differ only in initial configuration, so presets can be pre-built objects that are cloned.
- **Implement:** declare a `clone` method in a shared interface (or on every class of the hierarchy); give each class a copy constructor taking an instance of itself, calling the parent's copy constructor for inherited fields; `clone` calls `new Self(this)`; optionally keep a registry of prototypes for named presets.
- **Pros:** clone without coupling to concrete classes; remove repeated initialization code; build complex objects conveniently; alternative to inheritance for configuration presets.
- **Cons:** cloning objects with circular references is tricky.
- **Related:** can replace Memento for simple state snapshots; useful for saving Commands into history; Composite and Decorator heavy designs benefit from cloning whole structures. Abstract Factory can compose its methods from prototypes.

## Singleton
- **Intent:** ensure a class has only one instance and provide a global access point to it.
- **Use when:** exactly one instance must exist for all clients (a shared database handle), or you need stricter control than global variables give (nothing but the class can replace the instance).
- **Implement:** private static field for the instance; public static creation method with lazy initialization that always returns that instance; private constructor; replace direct constructor calls with the static method; make creation thread-safe in multithreaded code.
- **Pros:** guaranteed single instance; global access point; created only when first requested.
- **Cons:** violates Single Responsibility (solves two problems at once); can mask bad design where components know too much about each other; needs special handling with threads; hard to unit test since many frameworks use inheritance to mock and the constructor is private.
- **Related:** a Facade is often a Singleton. Flyweight resembles Singleton only if all shared state collapses into one object; Singleton may be mutable, Flyweights are immutable and can have many instances.
