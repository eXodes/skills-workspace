## Verdict

Yes, inheritance is the wrong call. A Stack is not an ArrayList in the Liskov sense: it promises far less. Extending ArrayList publishes every public method (`add(int, E)`, `set`, `sort`, `remove(int)`, `subList`, `clear`, iterators, and so on) as part of Stack's API, so you cannot enforce LIFO. The `set()` breakage you saw is the predictable result. This is the classic "Refused Bequest" smell: the subclass wants a small slice of the parent and ignores or contradicts the rest. (`java.util.Stack extends Vector` is the JDK's own well-known version of this mistake.)

## Fix: replace inheritance with delegation (composition)

Hold the list privately and expose only the operations a stack needs.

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

Notes:
- Keep the class `final` (or design it deliberately for extension). Otherwise subclasses can still bend the invariant.
- The field is private and never exposed. Do not return `items` or a live view of it.
- Name methods `push`/`pop`/`peek`. That makes call sites self-documenting and makes the compiler flag every old `add`/`remove` caller.

## Even better: use the JDK

Unless you need custom behavior, you may not need your own class. Use `ArrayDeque`, which is the JDK-recommended stack:

```java
Deque<Foo> stack = new ArrayDeque<>();
stack.push(x);
stack.pop();
stack.peek();
```

Caveats: `Deque` still exposes queue-style methods (`addLast`, `removeFirst`, ...), so if you need a *strict* LIFO boundary, wrap it in a small class like the one above (delegating to `ArrayDeque` instead of `ArrayList`). `ArrayDeque` is also faster than `ArrayList` for this use and does not allow nulls.

## Migration steps

1. Create the new class (or rename the old one) with the delegating implementation.
2. Let the compiler find every caller. Calls like `stack.add(x)` become `push(x)`; `stack.remove(stack.size() - 1)` becomes `pop()`.
3. Look specifically at the callers that use anything beyond add/remove-last/isEmpty (including the one that called `set()`). Those are either bugs or a sign that the code needs a different data structure, not a Stack.
4. Add a small test that pins the behavior: push/pop order, pop on empty throws, and no way to reach the underlying list.
5. If other code passes `Stack` where a `List` or `Collection` is expected, decide whether it truly needs that. If it only iterates, add a read-only `Iterable<E>` or a `List<E> snapshot()` returning `List.copyOf(items)` instead of widening the API.

## Rule of thumb

Use inheritance only for a true "is-a" relationship where substituting the subclass for the parent is always safe. Use composition when you just want to reuse the implementation. If you find yourself wanting only a subset of the parent's methods, delegate.
