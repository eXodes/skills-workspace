Yes, inheritance is the wrong call here. Replace it with composition: make the list a private field and expose only the three operations you use.

## Why it's wrong

- **Fails the "is-a" test.** A stack is not an `ArrayList`. `ArrayList` promises random access, insert-at-index, sort and `set()`. A stack promises LIFO and nothing else. Subclassing says the subclass keeps every promise of the parent (Liskov substitution). Yours cannot, because callers can break LIFO through the inherited API.
- **You inherited the whole public API.** Every `ArrayList` method is now part of `Stack`'s contract. `set()` breaking your invariant is one case of a general problem. `add(int, E)`, `sort()`, `remove(int)`, `subList()` and `addAll()` all break it too.
- **You can't fix it by overriding.** Overriding each unwanted method to throw `UnsupportedOperationException` is a smell (Refused Bequest). It turns compile-time errors into runtime errors, and you would need to track every method `ArrayList` adds in future Java versions.
- **The implementation is now locked in.** Callers who rely on being an `ArrayList` make it hard to switch to an `ArrayDeque` or a linked structure later.
- **Java already has this problem.** `java.util.Stack extends Vector` is a well-known design mistake for the same reasons. The JDK docs recommend `Deque` instead.

## What to do instead

Replace inheritance with delegation. The class owns a list and exposes only the operations a stack needs:

```java
public final class Stack<E> {
    private final ArrayList<E> items = new ArrayList<>();

    public void push(E e) {
        items.add(e);
    }

    public E pop() {
        if (items.isEmpty()) throw new EmptyStackException();
        return items.remove(items.size() - 1);
    }

    public E peek() {
        if (items.isEmpty()) throw new EmptyStackException();
        return items.get(items.size() - 1);
    }

    public boolean isEmpty() {
        return items.isEmpty();
    }
}
```

Notes:

- The class is `final` and the field is `private final`, so the invariant can't be broken from outside, including by subclasses.
- Names are `push`/`pop`/`peek` rather than `add`/`remove`, so the API says what it means. Keep `add`/`remove` only if renaming would touch too many callers.
- Add `size()` or `Iterable<E>` only if a caller actually needs it. If you add iteration, make sure it can't be used to mutate.

## Simpler option: use the JDK

If you don't need a custom type, use `ArrayDeque<E>` as the stack: `push()`, `pop()`, `peek()`, `isEmpty()`. It is faster than `ArrayList` for this use. The catch is that it exposes the full `Deque` API, so you get the same "callers can do too much" issue (such as `addLast`). If you want the narrow contract enforced by the compiler, keep your own wrapper class, and use `ArrayDeque` as the backing field instead of `ArrayList`.

## Migrating safely

1. **Find the damage.** Search for every usage of `Stack` that calls something other than `add`, `remove` (at the end) and `isEmpty`. Those are the places that already depend on the leak. The `set()` bug is one of them, so check it for other callers.
2. **Introduce the delegating class** under the same name (or a new name if you want a gradual migration).
3. **Let the compiler guide you.** Every call that no longer compiles is a caller using the leaked API. Decide for each one whether it really needs a stack, or whether it should be using a `List` and not a `Stack`.
4. **Rename** `add`/`remove` to `push`/`pop` if you want, using your IDE's rename refactoring.
5. **Add a test** for the LIFO invariant, and one for popping an empty stack.

## When inheritance would have been fine

Inheritance is appropriate when the subclass really is a more specific version of the parent and keeps all of its behavior, such as `LinkedHashMap extends HashMap`. The rule of thumb is to prefer composition when you want to reuse the implementation but not the interface.
