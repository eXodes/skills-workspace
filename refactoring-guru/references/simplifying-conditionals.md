# Simplifying Conditional Expressions

Conditionals get complicated by accretion: every new case is a stopgap. These techniques flatten, name, merge or eliminate them.

Contents: Consolidate Conditional Expression · Consolidate Duplicate Conditional Fragments · Decompose Conditional · Replace Conditional with Polymorphism · Remove Control Flag · Replace Nested Conditional with Guard Clauses · Introduce Null Object · Introduce Assertion

---

### Decompose Conditional
- **Use when:** a complex if/else or switch hides intent. By the time you understand the `then`, you forget the condition.
- **Do:** Extract Method on the condition, the `then` block and the `else` block, each named for its purpose (`isSalaryDay()` beats a date comparison).
- **Cures:** Long Method.

### Consolidate Conditional Expression
- **Use when:** several conditionals lead to the same result or action.
- **Steps:** first confirm none has side effects. Combine with `and`/`or`: nested conditionals join with `and`; consecutive ones join with `or`. Then Extract Method for the combined condition, named for its purpose.
- **Gain:** shows you are doing one check with one action; removes duplicated control flow.
- **Cures:** Duplicate Code.

### Consolidate Duplicate Conditional Fragments
- **Use when:** identical code appears in every branch, often from independent edits.
- **Do:** code at the start of the branches moves before the conditional; code at the end moves after it; code in the middle first gets shifted to the start or end if that does not change the outcome. Extract Method if it is more than a line.
- **Cures:** Duplicate Code.

### Replace Nested Conditional with Guard Clauses
- **Use when:** nested conditionals form an arrow of indentation and the normal path is hard to see.
- **Do:** isolate special cases and edge cases as flat checks at the top that return (or throw) immediately; leave the main path unindented below. Remove side effects first if needed (Separate Query from Modifier). Afterwards guards that share a result can be merged with Consolidate Conditional Expression.

### Replace Conditional with Polymorphism
- **Use when:** a conditional chooses behavior by object class, by a field's value, or by the result of a method call, especially if the same branching is scattered across methods.
- **Do:** create a subclass per branch, put a shared method in the hierarchy, move each branch into its subclass, and replace the conditional with a method call.
- **Preparation:** if the conditional lives in a method of an unsuitable class, Extract Method and Move Method first; if no hierarchy exists, build one with Replace Type Code with Subclasses or State/Strategy.
- **Gains:** Tell-Don't-Ask (tell the object what to do and let it decide how); new variants arrive as new subclasses without touching existing code (Open/Closed).
- **Cures:** Switch Statements.
- **Skip when:** the conditional is small and stable. An enum switch in one place can be fine.

### Remove Control Flag
- **Use when:** a boolean variable steers multiple conditions or loop exits. This is a leftover of single-exit style.
- **Do:** replace flag assignments with `break` (leave loop), `continue` (skip iteration) or `return`; delete the flag and its checks.

### Introduce Null Object
- **Use when:** many `if (x == null)` checks scatter through code because some methods return null instead of an object.
- **Steps:** create a subclass that acts as the null object; add `isNull()` to both (true only for the null object); return the null object instead of null; replace null checks; then override methods in the null class to hold the default behavior that used to be in the `else` branches, so the conditional disappears.
- **Cost:** another class.
- **Cures:** Switch Statements, Temporary Field.

### Introduce Assertion
- **Use when:** a section of code silently assumes something (an object's state, a parameter's range). Comments describing "this only works when..." mark the spots.
- **Do:** add an assertion for the assumption. It documents the condition and stops execution before the wrong result corrupts data. A failing assertion also reveals a missing test.
- **Watch out:** if the failure can be caused by user or system action and you can handle it, throw a named exception instead. Unhandled generic exceptions are basically assertions. Assertions check programmer errors, not input validation.
- **Cures:** Comments.
