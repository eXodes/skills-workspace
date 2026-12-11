Yes, inheritance is the wrong call. Replace it with composition: `Stack` holds a private list and exposes only the operations you want.

## Why it's wrong

- **Fails the "is-a" test.** A stack is not an `ArrayList`. Substituting a `Stack` anywhere a `List` is expected is meaningless, and `Stack` can't honour the `List` contract (index access, `set`, `sort`) without breaking its own LIFO invariant.
- **Leaks the whole API.** Every public `ArrayList` method becomes part of your public surface. You can't remove any of it later without breaking callers, so `set()` abuse is now a permanent hazard.
- **Locks in the implementation.** Callers can cast to `ArrayList`/`List` and depend on it. You can't switch to an array-backed or linked structure without a breaking change.
- **Fragile base class.** Subclass behaviour can depend on `ArrayList` internals, such as `addAll` calling `add`. Those details change between JDK versions.
- Java made the same mistake with `java.util.Stack extends Vector`. It is the standard cautionary example of this problem.

## Fix: composition (Replace Inheritance with Delegation)

```java
public final class Stack<E> {
    private final ArrayList<E> items = new ArrayList<>();

    public void push(E e) {
        items.add(e);
    }

    public E pop() {
        if (items.isEmpty()) throw new NoSuchElementException("stack is empty");
        return items.remove(items.size() - 1);
    }

    public E peek() {
        if (items.isEmpty()) throw new NoSuchElementException("stack is empty");
        return items.get(items.size() - 1);
    }

    public boolean isEmpty() {
        return items.isEmpty();
    }

    public int size() {
        return items.size();
    }
}
```

- **Private field.** Only the methods you wrote exist, so the invariant can't be broken from outside.
- **`final` class.** This stops someone from re-opening the same hole by subclassing it.
- **Named operations.** `push`/`pop`/`peek` say what they do. If you must keep the existing method names (`add`/`remove`) for now, keep them, but rename when you can.

## Alternative: just use `ArrayDeque`

If you don't need a custom type, `java.util.ArrayDeque` (or `Deque<E>`) is the JDK's recommended stack. Its Javadoc says to prefer it over `java.util.Stack`.

```java
Deque<String> stack = new ArrayDeque<>();
stack.push("a");
stack.pop();
stack.peek();
```

It is faster than a wrapper around `ArrayList` and well understood. The catch is that `Deque` still exposes queue operations such as `addLast` and `removeFirst`. If you want the invariant enforced by the type, keep your own small `Stack` class and have it wrap an `ArrayDeque` instead of an `ArrayList`.

## Migration steps

1. **Add the new class.** Write the delegating `Stack` (or give it a temporary name) with the methods callers actually use.
2. **Find the callers.** Delete `extends ArrayList` and let the compiler list every call that used inherited methods. Each hit falls into one of these:
   - Legitimate use: add a named method on `Stack`.
   - Misuse (`set`, `add(index, e)`, `sort`): fix the caller. These are the bugs you already hit.
3. **Check the broken invariant.** Look at what `set()` corrupted. It may have left bad data or bugs in production paths that need their own fix.
4. **Check for `List` consumers.** If any code passes `Stack` as a `List`/`Collection`, such as iteration or `stream()`, decide what you want there. Options: add `Iterable<E>` (iterates top-to-bottom or bottom-to-top, documented) or a read-only view via `List.copyOf(items)` / `Collections.unmodifiableList(items)`. Don't re-expose the mutable list.
5. **Add a test.** One unit test covers LIFO order, `pop`/`peek` on empty, and `isEmpty`. It also guards against someone reintroducing the problem later.

## Rule of thumb

Use inheritance only when the subclass is a true specialisation that can be used wherever the parent is expected, and you control or trust the parent's evolution. If you only want to reuse the implementation, delegate.
