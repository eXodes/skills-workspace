# Dealing with Generalization

Techniques for moving functionality along inheritance hierarchies, and for converting between inheritance and delegation.

Contents: Pull Up Field · Pull Up Method · Pull Up Constructor Body · Push Down Field · Push Down Method · Extract Subclass · Extract Superclass · Extract Interface · Collapse Hierarchy · Form Template Method · Replace Inheritance with Delegation · Replace Delegation with Inheritance

---

### Pull Up Field
- **Use when:** two subclasses have the same field (from independent growth).
- **Steps:** confirm they serve the same purpose; rename to a common name if different; declare it in the superclass (protected if the originals were private); remove from subclasses; consider Self Encapsulate Field.
- **Cures:** Duplicate Code.

### Pull Up Method
- **Use when:** subclasses have methods that do the same or nearly the same work.
- **Steps:** make the methods identical (align parameters and bodies); copy to the superclass; if the body uses subclass-only fields or methods, pull them up too, or declare them abstract (or as abstract getters) in the superclass, which may make the superclass abstract; delete from subclasses; also applies when a subclass overrides a method with essentially identical work.
- **Cures:** Duplicate Code.

### Pull Up Constructor Body
- **Use when:** subclass constructors contain mostly identical code.
- **Steps:** create a superclass constructor with only the parameters it needs; move the common code from the beginning of the subclass constructors; call `super(...)` first from each. In languages where the superclass constructor runs first automatically (C++, and Java if not explicit), only code at the start can move. Constructors are not inherited, so simple Pull Up Method does not work.
- **Cures:** Duplicate Code.

### Push Down Field
- **Use when:** a field in the superclass is used by only a few subclasses (a planned feature never materialized, or part of the hierarchy was extracted).
- **Do:** declare it in those subclasses and remove it from the superclass. Improves coherence; when several subclasses use it differently it creates duplication, so only do it if they will diverge.
- **Cures:** Refused Bequest.

### Push Down Method
- **Use when:** behavior in the superclass is used by one or a few subclasses.
- **Do:** copy to the subclass, remove from the superclass, verify callers use the right subclass. If several but not all subclasses need it, create an intermediate subclass to avoid duplication.
- **Cures:** Refused Bequest.

### Extract Subclass
- **Use when:** a class has features used only in certain cases (a rare use case still owned by the class).
- **Do:** create a subclass, move those features into it, and instantiate it for those cases (Replace Constructor with Factory Method helps).
- **Watch out:** inheritance gives one axis only. For dogs varying by size and by fur, subclasses by size and by fur cannot combine into a large smooth dog; use composition (Strategy) with component fields instead.
- **Cures:** Large Class.

### Extract Superclass
- **Use when:** two classes share fields and methods or do similar work in the same or different ways.
- **Steps:** create an abstract superclass; use Pull Up Field, Pull Up Method and Pull Up Constructor Body (fields first); update client type declarations to the superclass where possible.
- **Limit:** not applicable if a class already has a superclass (then consider Extract Class and delegation).
- **Cures:** Duplicate Code.

### Extract Interface
- **Use when:** several clients use the same slice of a class's interface, or two classes share a part of their interface, or you want to document a role a class plays or the operations expected of interchangeable servers.
- **Steps:** create an empty interface; declare the common operations; make classes implement it; change client declarations to the interface.
- **Limit:** an interface shares signatures, not code. For duplicate code use Extract Class (delegate to a component) or Extract Superclass.

### Collapse Hierarchy
- **Use when:** a subclass is practically the same as its superclass, after features were removed or moved.
- **Steps:** pick the easier class to remove; Pull Up or Push Down members to merge; update references; delete the empty class.
- **Watch out:** with several subclasses, remaining ones inherit from the survivor, which may violate Liskov substitution (collapsing `Transport` into `Car` makes `Plane` a `Car`).

### Form Template Method
- **Use when:** subclasses implement algorithms with the same steps in the same order, developed in parallel, with differing step details. Duplication at a higher level than copy-paste (sorting numbers vs sorting objects, differing only in comparison).
- **Steps:** split each algorithm into step methods (Extract Method); pull identical steps up (Pull Up Method); give the differing steps the same names and signatures; pull up the algorithm skeleton as the template method, declaring the varying steps abstract.
- **Gain:** new variants are new subclasses (Open/Closed). Leads to the Template Method pattern.
- **Cures:** Duplicate Code.

### Replace Inheritance with Delegation
- **Use when:** the subclass uses only part of its superclass, cannot meaningfully inherit its data, or violates Liskov substitution (inheritance was used to share code, not because it is a kind of the parent). It is only a matter of time until someone calls an inherited method that should not be called.
- **Do:** give the class a field holding a superclass instance, delegate the methods it needs, drop the extends clause.
- **Gain:** no unneeded inherited methods; the delegate can be swapped, so you effectively get Strategy.
- **Cost:** many simple delegating methods.
- **Cures:** Refused Bequest.

### Replace Delegation with Inheritance
- **Use when:** a class delegates simple methods to every public method of one other class.
- **Do:** make it a subclass of the delegate, remove the delegating methods one by one (rename first if names differ), replace the delegate field references.
- **Do not use when:** the class delegates to only some of the delegate's public methods (violates Liskov), or the class already has a superclass.
