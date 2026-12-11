Yes, inheritance is the wrong call. This is the textbook case for **Replace Inheritance with Delegation**.

## The problem: Refused Bequest (significant)

**Where:** `Stack extends ArrayList`

**Why it hurts:** `Stack` is not a kind of `ArrayList`. It inherits the whole list API (`add(int, E)`, `set`, `sort`, `remove(int)`, ...) but only wants three operations. Every inherited method that breaks stack semantics is a public hole, and `set()` already broke your invariant. It will happen again. Inheritance here shares code, not an "is-a" relationship, and it breaks Liskov substitution: a `Stack` passed as a `List` can be mutated in ways a stack must not allow.

## Fix: Replace Inheritance with Delegation

Hold the list in a private field, expose only the stack operations, and drop the `extends` clause.

```java
// before
class Stack<E> extends ArrayList<E> { }

// after
class Stack<E> {
    private final List<E> items = new ArrayList<>();

    public void push(E e) { items.add(e); }

    public E pop() {
        if (items.isEmpty()) throw new EmptyStackException();
        return items.remove(items.size() - 1);
    }

    public boolean isEmpty() { return items.isEmpty(); }
}
```

### Steps (run tests after each)

1. Add a private `List<E> items` field, initialised with `new ArrayList<>()`.
2. Add `push`, `pop` and `isEmpty` that delegate to `items`. Keep the old `add`/`remove` names temporarily if many callers use them, then rename later (Rename Method).
3. Remove `extends ArrayList<E>`. The compiler now lists every caller using an inherited method you never meant to expose.
4. Fix those call sites. Each one is either a legitimate need (add a deliberate method) or a bug like the `set()` misuse (fix the caller).
5. If a caller needs to iterate or read, expose a narrow read-only view (`Collections.unmodifiableList(items)` or a `peek()`), not the list itself.

## Trade-offs

- **Cost:** a few one-line delegating methods. For three operations this is trivial. The cost only grows when you delegate most of a class's API (at that point, inheritance may fit, see Replace Delegation with Inheritance).
- **Gain:** the invariant lives in one class, and the backing store becomes swappable (for example `ArrayDeque`) without touching callers.
- **Breaking change:** callers relying on inherited methods stop compiling. That is the point, but check for public API or serialization concerns if `Stack` is published outside your codebase.

## Ruled out

- **Overriding the bad methods to throw `UnsupportedOperationException`:** you keep the Refused Bequest and move the failure from compile time to runtime.
- **Implementing a `Stack` interface and keeping the inheritance:** callers typed to the interface are safe, but anyone holding the concrete class still sees the list API.

## Also noticed

Java already has `java.util.ArrayDeque` (use `push`/`pop`/`peek`). Its docs recommend it over the legacy `java.util.Stack`, which makes the same mistake you did by extending `Vector`. If you do not need a custom type, using `Deque<E>` directly may be less code than writing `Stack` at all.
