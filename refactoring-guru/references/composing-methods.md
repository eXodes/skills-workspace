# Composing Methods

Techniques that restructure method bodies: shorten them, name their parts, untangle their temporaries. Long Method is the usual target; most of the others exist to unblock Extract Method.

Contents: Extract Method · Inline Method · Extract Variable · Inline Temp · Replace Temp with Query · Split Temporary Variable · Remove Assignments to Parameters · Replace Method with Method Object · Substitute Algorithm

---

### Extract Method
- **Use when:** a fragment of code can be grouped and named. The longer a method, the harder it is to say what it does.
- **Do:** move the fragment into a new method named for its purpose, and replace the fragment with a call.
- **Steps:**
  1. Create the method, named for what it does, not how.
  2. Move the fragment and put a call in its place.
  3. Variables declared and used only inside the fragment become locals of the new method.
  4. Variables declared before the fragment become parameters. If that makes the parameter list awkward, remove the variable first with Replace Temp with Query.
  5. If the fragment changes a local that is used afterwards, return that value.
- **Gains:** readability, less duplication (the new method can be reused), isolated logic with fewer accidental modifications.
- **Cures:** Duplicate Code, Long Method, Feature Envy, Switch Statements, Message Chains. It is also the first step of many other techniques.

### Inline Method
- **Use when:** the method body is as clear as its name, or the method only delegates to another. Many tiny pass-through methods become a tangle. Methods often get this short as the program changes, so delete the ones that have outlived their purpose.
- **Do:** replace each call with the body and delete the method.
- **Steps:** confirm no subclass overrides it (if one does, do not inline); replace every call with the body; delete the method.
- **Cures:** Speculative Generality.

### Extract Variable
- **Use when:** an expression is hard to understand: a compound `if` condition, a long arithmetic expression without intermediate results, a multipart string.
- **Do:** put the expression, or its parts, into well-named variables.
- **Steps:** declare a variable before the expression and assign a part of it; replace that part with the variable; repeat for each complex part.
- **Watch out:** short-circuit evaluation is lost. In `a() || b()`, `b()` is skipped when `a()` is true, but once both are extracted into variables both always run. That matters when they are heavy or have side effects.
- **Tip:** often a stepping stone to Extract Method if the same expression appears elsewhere.
- **Cures:** Comments (the variable name replaces the explanatory comment).

### Inline Temp
- **Use when:** a temporary is assigned a simple expression and nothing else.
- **Do:** replace each use with the expression and delete the declaration.
- **Watch out:** a seemingly pointless temp may cache an expensive call that is used several times. Check before inlining.
- **Note:** rarely worth doing alone. It usually accompanies Replace Temp with Query or prepares an Extract Method.

### Replace Temp with Query
- **Use when:** a local variable holds an expression's result for later use, and it blocks extracting part of a long method or the same expression appears in other methods.
- **Do:** move the expression into a method that returns it, and call the method wherever the temp was read.
- **Steps:**
  1. Make sure the variable is assigned exactly once (if not, Split Temporary Variable first).
  2. Extract the expression into a method that only returns a value and does not change object state (if it does, Separate Query from Modifier).
  3. Replace the variable with calls to the new method.
- **Watch out:** the method is evaluated each time. The cost is usually negligible; if the expression is truly expensive, stop after extracting it and keep the temp as a cache.
- **Cures:** Long Method, Duplicate Code.

### Split Temporary Variable
- **Use when:** one local is reused to hold different intermediate values (excluding loop counters). Every reader must recheck which meaning applies at each point.
- **Do:** give each value its own variable with a self-explanatory name (`perimeter`, `area` instead of `temp`).
- **Steps:** at the first assignment, rename the variable for the value; rename the uses of that value; repeat for each later assignment.
- **Tip:** helps later Extract Method; making the new variables final/const enforces the single purpose.

### Remove Assignments to Parameters
- **Use when:** a method assigns a new value to one of its parameters.
- **Why:** with pass-by-reference the change can leak to the caller by accident; even in pass-by-value languages, a parameter that holds several meanings makes it unclear what the data is at any point.
- **Do:** copy the parameter into a local variable at the top and use the local from there on.
- **Tip:** same reasoning as Split Temporary Variable, and it makes repeated code easier to extract.

### Replace Method with Method Object
- **Use when:** a long method has so many intertwined locals that Extract Method cannot be applied.
- **Do:** turn the method into its own class: locals become fields, and the method splits into smaller methods of that class.
- **Steps:**
  1. Create a class named for the method's purpose.
  2. Add a field holding the original object (for data it needs) and a field per local variable.
  3. Add a constructor taking the original object and the parameters, initializing the fields.
  4. Declare the main method (such as `compute`) and copy the body, with locals replaced by fields.
  5. Replace the original method body with `new MethodObject(this, args).compute()`.
  6. Now split the body with Extract Method; the new methods live in the new class and do not pollute the original.
- **Cost:** an extra class, so more overall complexity.
- **Cures:** Long Method.

### Substitute Algorithm
- **Use when:** you found a simpler or faster algorithm, the algorithm now exists in a library or framework you can use, or changed requirements make the old one unsalvageable. Sometimes a method is so cluttered that rewriting is easier than gradual repair.
- **Steps:**
  1. Simplify the existing algorithm first (Extract Method for the unimportant parts) so the replaceable core is small.
  2. Write the new algorithm in a new method, swap it in and run tests.
  3. If results differ, compare against the old implementation. The new code is more often wrong than the old one.
  4. When tests pass, delete the old algorithm.
- **Cures:** Duplicate Code, Long Method.
