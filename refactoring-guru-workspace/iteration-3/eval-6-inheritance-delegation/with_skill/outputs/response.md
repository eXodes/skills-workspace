Yes, inheritance is the wrong call. `Stack` is not a kind of `ArrayList`. It reuses `ArrayList`'s storage, so it inherits every public method, and the `set()` bug you already hit is one result. This is the Refused Bequest smell. The fix is **Replace Inheritance with Delegation**.

## Why it hurts

`Stack` promises LIFO and uses 3 of `ArrayList`'s dozens of methods. Any caller can still call `add(0, x)`, `sort()`, `set(i, x)` or `remove(i)`, so the invariant is only as strong as your weakest caller. Extending `ArrayList` also makes it part of your public API. You can't swap the backing structure without breaking callers.

## Fix: Replace Inheritance with Delegation

Hold a list in a private field, drop `extends`, and expose only the operations a stack has.

```java
// before
class Stack<E> extends ArrayList<E> { }

// after
class Stack<E> {
    private final ArrayList<E> items = new ArrayList<>();

    public void push(E e) { items.add(e); }
    public E pop()        { return items.remove(items.size() - 1); }
    public boolean isEmpty() { return items.isEmpty(); }
}
```

Steps, running tests after each:

1. Add a private `ArrayList` field and make the existing methods delegate to it, while `extends` is still there.
2. Remove `extends ArrayList`. The compiler now lists every caller that used an inherited method.
3. For each caller, decide whether it needs a real stack operation (add `peek()` or `size()` to `Stack`) or whether it was misusing the class (fix the caller).
4. Make the field `private final`.

Step 2 is the useful one. The compile errors are the list of places that bypassed the invariant, and the `set()` bug is probably not the only one.

## Trade-offs

- **Cost:** a few one-line delegating methods. That is small, because you only delegate what you need.
- **Gain:** the invariant is enforced in one class, and you can swap the backing store (for example `ArrayDeque`) with no caller changes.
- **Don't build:** a `Stack` interface plus an implementation, unless you already have a second implementation. One class is enough.

## Check the JDK first

If you are free to change it, use `java.util.ArrayDeque` (or `Deque<E>`) for stack behavior. Java's own `java.util.Stack` extends `Vector` and has the same problem. The `Deque` docs recommend `ArrayDeque` over it. Keep your own wrapper only if you need a domain-specific API or want to hide the JDK type from callers.

## Ruled out

- **Overriding the unwanted methods to throw `UnsupportedOperationException`:** this keeps the Liskov violation and moves the failure from compile time to runtime.
- **Extract Interface:** this shares signatures, not behavior, and doesn't remove the inherited methods.
