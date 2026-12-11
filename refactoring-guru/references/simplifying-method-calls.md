# Simplifying Method Calls

Techniques that make method interfaces clearer: names, parameters, visibility, creation and error handling.

Contents: Add Parameter · Remove Parameter · Rename Method · Separate Query from Modifier · Parameterize Method · Introduce Parameter Object · Preserve Whole Object · Remove Setting Method · Replace Parameter with Explicit Methods · Replace Parameter with Method Call · Hide Method · Replace Constructor with Factory Method · Replace Error Code with Exception · Replace Exception with Test

For renaming, adding or removing parameters on a method with overrides: repeat the step in every superclass and subclass that declares it. Keep the program working by creating the new method, turning the old one into a delegate, migrating callers, then deleting the old method (deprecate instead if it is public API).

---

### Add Parameter
- **Use when:** the method lacks data it needs. A parameter suits occasional or changing data; if the data is always needed, a private field may be better.
- **Watch out:** parameters are easy to add and hard to remove, which is how Long Parameter List arises. A growing list may mean the data belongs in the class itself, or can come from an already accessible object.

### Remove Parameter
- **Use when:** a parameter is unused. Added "for the future" parameters usually stay unused; add one when it is needed.
- **Skip when:** overriding or overridden implementations use it.
- **Cures:** Speculative Generality.

### Rename Method
- **Use when:** the name does not say what the method does, either from the start or because the functionality grew.
- **Steps:** create a method with the new name that holds the code; make the old one call it; update callers; delete the old one (or deprecate if public).
- **Cures:** Alternative Classes with Different Interfaces, Comments.

### Separate Query from Modifier
- **Use when:** a method returns a value and also changes the visible state of the object (fields, database, files). Callers cannot ask without changing, and often do not know it.
- **Do:** split into a query that only returns and a modifier that only changes. Implements command-query separation.
- **Note:** a modifier that only caches in a private field is harmless. Queries can then be called freely and reordered.

### Parameterize Method
- **Use when:** several methods do nearly the same thing and differ in a value, number or operation.
- **Do:** Extract Method the shared part, replace the differing value with a parameter, and redirect old callers.
- **Watch out:** overdoing it produces a big complicated method; moving on/off switches into a parameter creates a conditional that calls for Replace Parameter with Explicit Methods.
- **Cures:** Duplicate Code.

### Introduce Parameter Object
- **Use when:** the same group of parameters travels together through several methods.
- **Steps:** create an immutable class for the group; add it as a parameter (Add Parameter); remove old parameters one at a time, testing; then look for behavior to move into the new class.
- **Watch out:** if only data moves and no behavior, you have created a Data Class.
- **Cures:** Long Parameter List, Data Clumps, Primitive Obsession, Long Method.

### Preserve Whole Object
- **Use when:** you pull several values out of an object and pass them separately to a method.
- **Do:** pass the object. The data-fetching code then lives in one place, the method, so changes do not ripple to every caller.
- **Watch out:** the method becomes less flexible: it now accepts only objects with that interface.
- **Cures:** Long Parameter List, Data Clumps, Primitive Obsession, Long Method.

### Remove Setting Method
- **Use when:** a field must be set at creation and never change.
- **Steps:** make sure the constructor takes the value; move setter-call arguments into constructor calls; use direct field access in the constructor; delete the setter. Basis of immutable objects and value objects.

### Replace Parameter with Explicit Methods
- **Use when:** a method runs different code depending on a parameter's value, the branches are big, and new variants are rare.
- **Do:** one method per variant (`startEngine()` rather than `setValue("engineEnabled", true)`); redirect callers; remove the original.
- **Skip when:** the method changes rarely and variants are not being added.
- **Cures:** Switch Statements, Long Method.

### Replace Parameter with Method Call
- **Use when:** a caller computes a value by calling a query and passes the result to a method that could call that query itself.
- **Do:** call the query inside the method and drop the parameter. Extract Method first if the computation is complex.
- **Requirements:** the computation must not depend on the method's own parameters.
- **Watch out:** you may need the parameter later for other callers.
- **Cures:** Long Parameter List.

### Hide Method
- **Use when:** a method is not used by other classes, or only inside its hierarchy.
- **Do:** make it private or protected, as private as possible. Static analysis and good test coverage help find candidates. A smaller public surface is easier to evolve, and getters/setters may become removable.
- **Cures:** Data Class.

### Replace Constructor with Factory Method
- **Use when:** a constructor does more than set fields, or object creation needs to return subclasses (typically after Replace Type Code with Subclasses), reuse instances (Change Value to Reference), or have descriptive names for different creation modes.
- **Do:** create a static factory method that calls the constructor, replace all constructor calls, then make the constructor private.
- **Gain:** the factory can return a subclass, a cached instance, or have a name that says what it returns.

### Replace Error Code with Exception
- **Use when:** a method signals errors with special return values. This is a procedural holdover.
- **Do:** throw an exception. Do one error code at a time: make callers handle the exception, then change the method to throw it, then remove the code checks.
- **Gains:** removes error-code conditionals from normal paths; exception classes can carry handling behavior; exceptions work in constructors, error codes cannot.
- **Watch out:** do not use exceptions for ordinary control flow.

### Replace Exception with Test
- **Use when:** you throw and catch an exception for something a simple condition check would handle. Exceptions are for real, unexpected errors.
- **Steps:** add a condition for the edge case before the try/catch and move catch-block code into it; make the catch throw a generic exception and run tests; if nothing throws, remove try/catch.
