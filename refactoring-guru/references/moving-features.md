# Moving Features between Objects

Techniques that relocate fields and methods between classes, create or delete classes, and manage what hides behind what. Use them when functionality ended up in the wrong place or one class does too much (or too little).

Contents: Move Method · Move Field · Extract Class · Inline Class · Hide Delegate · Remove Middle Man · Introduce Foreign Method · Introduce Local Extension

---

### Move Method
- **Use when:** a method uses (or is used by) another class more than its own. Move it to the class that holds most of the data it needs, or to reduce dependency between classes.
- **Steps:**
  1. List what the method uses in its own class; features used only by this method should move with it; features shared with other methods may mean moving those methods too.
  2. Check that superclasses and subclasses do not declare the method. If they do, either do not move it or give the recipient polymorphic behavior.
  3. Declare the method in the recipient (a better name may fit there).
  4. Decide how the old class reaches the recipient (existing field/method, or add one).
  5. Turn the old method into a delegating call, or delete it and update all callers.
- **Cures:** Shotgun Surgery, Feature Envy, Switch Statements, Parallel Inheritance Hierarchies, Message Chains.

### Move Field
- **Use when:** a field is used more by another class. Rule of thumb: put a field where the methods that use it live (or where most of them are). Often part of Extract Class.
- **Steps:**
  1. If the field is public, first Encapsulate Field.
  2. Create the field and accessors in the recipient.
  3. Decide how to reach the recipient.
  4. Replace all references with calls to the recipient (handle subclasses if the field was not private).
  5. Delete the original field.
- **Cures:** Shotgun Surgery, Parallel Inheritance Hierarchies, Inappropriate Intimacy.

### Extract Class
- **Use when:** one class does the work of two. Classes start clear, then grow a method, then a field, until they carry more responsibilities than planned. Supports the Single Responsibility Principle, and a class with one responsibility is safer to change.
- **Steps:**
  1. Decide how to split responsibilities.
  2. Create the new class and link it from the old one (prefer a one-way link so the new class is reusable).
  3. Use Move Field and Move Method for each piece, private methods first, testing after every move.
  4. Review both classes, rename the old one if its role changed, and remove any two-way link you can.
  5. Decide whether the new class is exposed to clients or hidden behind the old one.
- **Watch out:** overdoing it leads to Inline Class.
- **Cures:** Duplicate Code, Large Class, Divergent Change, Data Clumps, Primitive Obsession.

### Inline Class
- **Use when:** a class does almost nothing, has no planned future responsibility, usually after other refactorings drained it.
- **Steps:** mirror the donor's public members in the recipient (delegating at first); redirect all references to the recipient; test; Move Method and Move Field until the donor is empty; delete it.
- **Cures:** Shotgun Surgery, Lazy Class, Speculative Generality.

### Hide Delegate
- **Use when:** the client gets object B from object A and then calls B (a call chain). The client is coupled to the structure of A's relationships, so any change in them ripples to the client.
- **Do:** add methods to A that delegate to B; clients call A only; drop the accessor to B if no one needs it.
- **Watch out:** too many delegating methods turns A into a Middle Man.
- **Cures:** Message Chains, Inappropriate Intimacy.

### Remove Middle Man
- **Use when:** a class has too many methods that only delegate. Either the class adds nothing, or each new feature on the delegate demands another delegating method.
- **Do:** add a getter for the delegate and have clients call it directly; delete the delegating methods.
- **Cures:** Middle Man. It is the inverse of Hide Delegate; find the balance for your case.

### Introduce Foreign Method
- **Use when:** a utility class (often third-party) lacks a method you need and you cannot add it.
- **Do:** write the method in the client class and pass an instance of the utility class as an argument. Mark it in a comment as a foreign method that belongs in the utility class if that ever becomes possible.
- **Gain:** removes duplication of that logic across the codebase.
- **Watch out:** future maintainers may not understand why it lives here. If you need several such methods, use Introduce Local Extension.
- **Cures:** Incomplete Library Class.

### Introduce Local Extension
- **Use when:** you need several methods that the utility class lacks and cannot add.
- **Do:** create an extension class, either:
  - a **subclass** (easier, but blocked if the class is final), or
  - a **wrapper** that holds the utility object and delegates (more work: many simple delegating methods).
- **Steps:** create the extension; give it a constructor mirroring the original's plus a converting constructor that takes an original instance; add the new methods, moving foreign methods in; use the extension instead of the original in client code.
- **Cures:** Incomplete Library Class.
