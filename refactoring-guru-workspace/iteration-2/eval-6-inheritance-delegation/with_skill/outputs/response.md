Yes, inheritance is the wrong call here. `Stack` is not a kind of `ArrayList`: you inherited it to reuse code. The smell is **Refused Bequest**. `Stack` uses three methods and inherits dozens it should never expose. The `set()` bug you hit is the predictable result: it was only a matter of time before someone called an inherited method that breaks the stack invariant.

## Fix: Replace Inheritance with Delegation

Drop the `extends`, hold an `ArrayList` in a private field, and delegate only the methods you need.

**Before**
```java
class Stack<T> extends ArrayList<T> {
    void push(T item) { add(item); }
    T pop()           { return remove(size() - 1); }
}
```

**After**
```java
class Stack<T> {
    private final List<T> items = new ArrayList<>();

    void push(T item) { items.add(item); }
    T pop()           { return items.remove(items.size() - 1); }
    boolean isEmpty() { return items.isEmpty(); }
}
```

## Steps (run tests after each)

1. Add a private `items` field holding an `ArrayList`, initialized in the constructor.
2. Change each `Stack` method to call `items` explicitly (`add` becomes `items.add`, and so on).
3. Remove `extends ArrayList`.
4. Compile. Every error is a caller using an inherited method you never intended to support: `set()`, `add(index, x)`, `sort()`, iteration and so on.
5. For each one, decide: it was misuse (fix the caller), or a real need (add a named method to `Stack`, such as `peek()` or `size()`). Do not re-add blanket delegation.

Step 4 is the useful part. The compiler gives you a complete list of the places that were relying on the leak, including the code that broke the invariant.

## Trade-offs

- **Cost:** a few one-line delegating methods. For a three-method class this is trivial.
- **Gain:** the invariant is enforced by the type, and you can swap the backing store later (for example `ArrayDeque`) without touching callers.
- **If callers need to pass it as a `List` or `Collection`:** that is a sign they want a real list, not a stack. Fix those call sites instead of re-inheriting.

## Ruled out

- **Overriding `set()`, `add(int, E)` and the rest to throw:** you would need to block every mutator and keep up as the API grows, and the class would still claim to be a `List`, which violates Liskov substitution.
- **Keep inheriting and document "don't call these":** this is what already failed.

**Also worth knowing:** if you were not bound to a custom class, the JDK already has `ArrayDeque`, which is the recommended stack (`push`, `pop`, `peek`). `java.util.Stack` extends `Vector` and has the same flaw you are fixing. If other code only needs LIFO behavior, consider having `Stack` wrap an `ArrayDeque` or replacing it outright.
