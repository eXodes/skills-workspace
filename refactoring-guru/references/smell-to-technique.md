# Smell to Technique Map

Start from what looks wrong and find the techniques that fix it. Smells are symptoms, not verdicts: they point at places worth a look, and a few are fine in context.

Contents: Bloaters · Object-Orientation Abusers · Change Preventers · Dispensables · Couplers

## Bloaters (things that grew too big)

| Smell | Looks like | Techniques |
|---|---|---|
| Long Method | a method past ~10 lines that needs comments to follow | Extract Method; Replace Temp with Query; Replace Method with Method Object (tangled locals); Decompose Conditional; Introduce Parameter Object / Preserve Whole Object |
| Large Class | many fields, methods, responsibilities | Extract Class; Extract Subclass; Extract Interface; Duplicate Observed Data (GUI classes holding domain data) |
| Primitive Obsession | primitives for domain concepts, type-code constants, arrays holding mixed data | Replace Data Value with Object; Replace Type Code with Class / Subclasses / State-Strategy; Replace Array with Object; Introduce Parameter Object; Extract Class |
| Long Parameter List | more than ~3 parameters | Replace Parameter with Method Call; Preserve Whole Object; Introduce Parameter Object |
| Data Clumps | the same group of variables travels together | Extract Class; Introduce Parameter Object; Preserve Whole Object |

## Object-Orientation Abusers (OOP applied incompletely or wrongly)

| Smell | Looks like | Techniques / patterns |
|---|---|---|
| Switch Statements | complex switch or if-chain on type, repeated in several places | Extract Method + Move Method, then Replace Type Code with Subclasses or State/Strategy, then Replace Conditional with Polymorphism; Replace Parameter with Explicit Methods; Introduce Null Object. Patterns: Strategy, State, Command |
| Temporary Field | fields set only in some circumstances | Extract Class; Introduce Null Object |
| Refused Bequest | a subclass uses only some inherited members | Push Down Field / Method; Replace Inheritance with Delegation |
| Alternative Classes with Different Interfaces | two classes do the same job under different names | Rename Method; Move Method; Extract Superclass; Add Parameter |

## Change Preventers (one change forces many edits)

| Smell | Looks like | Techniques / patterns |
|---|---|---|
| Divergent Change | one class edited for unrelated reasons (new DB means changing these methods, new product type means changing those) | Extract Class; Extract Superclass / Subclass |
| Shotgun Surgery | one change touches many classes | Move Method; Move Field; Inline Class |
| Parallel Inheritance Hierarchies | adding a subclass here forces a subclass there | Move Method; Move Field to make one hierarchy refer to the other, then remove it |

## Dispensables (things whose absence improves the code)

| Smell | Looks like | Techniques |
|---|---|---|
| Comments | a comment explaining a murky block | Extract Variable; Extract Method; Rename Method; Introduce Assertion |
| Duplicate Code | the same or near-same code in several places | Extract Method; Pull Up Field/Method/Constructor Body; Form Template Method; Extract Class; Extract Superclass; Substitute Algorithm; Consolidate Conditional Expression; Consolidate Duplicate Conditional Fragments; Parameterize Method |
| Lazy Class | a class that does too little | Inline Class; Collapse Hierarchy |
| Data Class | fields plus getters/setters, no behavior | Encapsulate Field; Encapsulate Collection; Remove Setting Method; Hide Method; Move Method / Extract Method to bring behavior in |
| Dead Code | unused variables, parameters, methods, classes | delete it; Inline Class; Collapse Hierarchy; Remove Parameter |
| Speculative Generality | unused abstraction, hooks or parameters built "just in case" | Collapse Hierarchy; Inline Class; Inline Method; Remove Parameter |

## Couplers (excess coupling or excess delegation)

| Smell | Looks like | Techniques |
|---|---|---|
| Feature Envy | a method uses another class's data more than its own | Move Method; Extract Method then Move Method. (Strategy and Visitor are deliberate exceptions) |
| Inappropriate Intimacy | classes dig into each other's internals | Move Method; Move Field; Change Bidirectional Association to Unidirectional; Extract Class; Hide Delegate; Replace Delegation with Inheritance |
| Message Chains | `a.getB().getC().doIt()` | Hide Delegate; Extract Method then Move Method |
| Middle Man | a class that only forwards calls | Remove Middle Man; Inline Method |
| Incomplete Library Class | a library lacks a method you need and you cannot edit it | Introduce Foreign Method (one or two); Introduce Local Extension (several) |

## Choosing the order

- Clean up bodies before structure: Extract Method / Extract Variable / Replace Temp with Query first; they expose what can move.
- Move behavior before introducing patterns. A conditional that still sits in the wrong class cannot become polymorphism cleanly.
- After each move, run tests. Do one named technique at a time; do not blend several into an unreviewable step.
- A smell that is cheap to live with, in stable code nobody edits, is not a priority.
