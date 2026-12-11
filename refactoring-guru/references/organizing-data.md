# Organizing Data

Techniques that give data better homes: replace primitives and arrays with objects, encapsulate fields and collections, settle value-vs-reference, and remove type codes.

Contents: Change Value to Reference · Change Reference to Value · Duplicate Observed Data · Self Encapsulate Field · Replace Data Value with Object · Replace Array with Object · Change Unidirectional Association to Bidirectional · Change Bidirectional Association to Unidirectional · Encapsulate Field · Encapsulate Collection · Replace Magic Number with Symbolic Constant · Replace Type Code with Class · Replace Type Code with Subclasses · Replace Type Code with State/Strategy · Replace Subclass with Fields

---

### Change Value to Reference
- **Use when:** many identical instances of one class should be a single shared object. Reference objects model one real-world thing with one program object (user, order, product). Value objects model one thing with many copies (date, phone number, color). A value that gains changeable data must become a reference, so changes are visible everywhere.
- **Steps:** apply Replace Constructor with Factory Method; decide what provides the references (a storage object or static registry); decide whether to create them upfront or lazily; make the factory return the shared instance.
- **Cost:** references are harder to implement.

### Change Reference to Value
- **Use when:** a reference object is small, rarely changes, and managing its lifecycle is not worth it (always fetching from storage, awkward in distributed or parallel systems). Immutable values avoid whole classes of problems.
- **Steps:** make the object immutable (Remove Setting Method; fields only set in the constructor); add an equality comparison; make the constructor public and remove the factory if possible.
- **Watch out:** if the value must change, every copy representing the same entity must be updated, which is so burdensome that a reference is easier.

### Duplicate Observed Data
- **Use when:** domain data lives in GUI classes. Separate it into domain classes and keep the two synchronized, so you can add views (desktop, mobile) without touching business logic, and different people can work on each.
- **Steps:** hide GUI-held data behind accessors (Self Encapsulate Field); create a domain class holding the data; make GUI event handlers write through the setters to the domain object; connect with Observer so domain changes update the display.
- **Not for:** classic web apps where classes are recreated per request. The principle (extract business logic) still applies, but via other techniques.
- **Cures:** Large Class.

### Self Encapsulate Field
- **Use when:** a class reads and writes its own private fields directly, and you need lazy initialization, validation, a subclass override, or an immutable field with no setter.
- **Do:** create a getter (and optional setter), protected or public, and replace all direct field access inside the class with them.
- **Note:** different from Encapsulate Field, which makes a public field private. Direct access is simpler to read; accessors are more flexible.

### Replace Data Value with Object
- **Use when:** a primitive field (string, number) has grown behavior and associated data (a phone number with formatting and validation) and that pairing is duplicated across classes. A special case of Extract Class.
- **Steps:** Self Encapsulate Field first; create a class holding the value, its getter, and a constructor taking the value (no setter: each new value creates a new object); change the original field's type; update getter, setter and constructor to use the new class; add behaviors to the new class.
- **Cures:** Duplicate Code, Primitive Obsession.

### Replace Array with Object
- **Use when:** an array holds different kinds of data, like post-office boxes (name in slot 0, address in slot 14). Putting something in the wrong slot fails badly and readers must decode what is where.
- **Steps:** create a class that wraps the array; add a named accessor per element and replace array usage; make the array private; give each element its own field; delete the array. Behavior can now move into the class, and fields are easier to document than indexes.
- **Cures:** Primitive Obsession.

### Change Unidirectional Association to Bidirectional
- **Use when:** client code now needs to navigate both ways between two classes. If the reverse is cheap to compute, compute it instead; keep a stored reverse link when computation is complex.
- **Steps:** add a field for the reverse reference; pick a "dominant" class that owns association updates and calls a utility method on the other side; write that utility method (named so no one uses it for other purposes); route old association-managing methods through the dominant class.
- **Cost:** harder to implement and maintain, and the classes become interdependent.

### Change Bidirectional Association to Unidirectional
- **Use when:** one side never uses the other. Two-way links need extra creation/deletion code, can block garbage collection (mutually referencing abandoned objects), and force both classes to be used together.
- **Steps:** confirm one side does not need the link (or it can be obtained another way, or the dependent class can be handed the object it needs as a parameter); remove the field and the code that maintains it on the unneeded side; fix the clients.
- **Cures:** Inappropriate Intimacy.

### Encapsulate Field
- **Use when:** a field is public. Anyone can read and modify the data unchecked, which couples behavior and data across the code.
- **Steps:** create getter and setter; replace each read with the getter and each write with the setter; make the field private.
- **Exception:** rare performance cases, such as a graphics point class with millions of instances where method calls cost real CPU.
- **Cures:** Data Class.

### Encapsulate Collection
- **Use when:** a class exposes a collection field with a plain getter and setter. A returned collection lets clients change contents without the owner's knowledge and reveals internal structure.
- **Do:** the getter returns a read-only view (or a copy); remove the setter; add add/remove methods so the owner controls modification (and replaces any "set whole collection" call with clear+add if needed).
- **Cures:** Data Class.

### Replace Magic Number with Symbolic Constant
- **Use when:** a number (or string) with hidden meaning appears in code. Find-and-replace cannot change it safely because the same number may mean different things elsewhere.
- **Do:** declare a constant with a self-explanatory name and replace the literals. The constant is live documentation and has one place to change.
- **Not all numbers are magic:** if the meaning is obvious (such as 0 as the start index) leave it.
- **Alternatives:** a method call (use the collection's length method instead of a hard-coded size); a type-code number is better handled by the type-code techniques below.

### Replace Type Code with Class
- **Type code:** a set of numbers or strings standing in for allowed values of an entity (roles A/E/U), often named via constants.
- **Use when:** the field holds a type code that is **not** used in conditions and does not affect behavior.
- **Why:** setters rarely validate the value, and tooling cannot type-check primitives, so wrong values pass compilation and crash later.
- **Do:** create a class whose instances represent the allowed values; use it as the field and parameter type.
- **Cures:** Primitive Obsession.

### Replace Type Code with Subclasses
- **Use when:** the type code **does** drive behavior (conditionals or switches on it), and the object's type does not change during its life. A mis-cased `"admin"` vs `"ADMIN"` silently runs the wrong branch.
- **Do:** create a subclass per code value, move the type-specific behavior into them, replace conditionals with polymorphism (Replace Conditional with Polymorphism). Use Replace Constructor with Factory Method so callers still choose the type from the code.
- **Cures:** Primitive Obsession.

### Replace Type Code with State/Strategy
- **Use when:** the type code affects behavior but subclassing is impossible (the class already has a hierarchy for another reason), or the code value changes during the object's lifetime.
- **Do:** replace the type code with a state object; changing the value means swapping the state object. Add a new value by adding a new state subclass without changing existing code. Self Encapsulate the field, create the state class with subclasses per code, move conditional behavior into the states.
- **State vs Strategy:** the mechanics are the same. Choose State if the object switches its own state over time; Strategy if the behavior is picked from outside as an interchangeable algorithm.
- **Cost:** many extra classes if the type code case is simple.

### Replace Subclass with Fields
- **Use when:** subclasses differ only in methods that return constants. Often what remains after most behavior moved elsewhere.
- **Steps:** Replace Constructor with Factory Method on the subclasses; switch callers to the superclass factory; add fields in the superclass for each constant; a protected superclass constructor sets them; subclass constructors pass the values up; implement the accessors in the superclass; delete the subclasses.
