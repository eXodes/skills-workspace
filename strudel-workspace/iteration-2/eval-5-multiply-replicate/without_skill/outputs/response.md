# `*` vs `!`

- `c*3` **speeds up**: three `c` events squeezed into the slot that one `c` would occupy.
- `c!3` **repeats**: three `c` steps, each taking a normal step.

```javascript
note("c*3 e")   // c c c in the first half, e in the second half: [c c c] e
note("c!3 e")   // c c c e, four equal steps
```

So with `c*3` the step count stays the same and the slot is subdivided. With `c!3` the step count grows, so the whole cycle has more steps and each is shorter.

On its own, `note("c*3")` and `note("c!3")` sound identical (three even notes per cycle), because there is only one step group. The difference appears when other steps are present.

Also: `c _` or `c@3` stretches a step (elongation), and `c*<2 3>` alternates the multiplier each cycle.
