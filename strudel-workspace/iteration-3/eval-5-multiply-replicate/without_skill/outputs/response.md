# `*` vs `!`

- `c*3` = **speed up**: fit 3 repetitions of `c` into the **one step's** time. Does not add steps.
- `c!3` = **replicate**: copy `c` as 3 **separate steps**, each taking a normal step's time.

```javascript
note("c*3")        // 3 fast c's in one cycle
note("c*3 e")      // [c c c] e   -> c's squeezed into first half, e in second half
note("c!3 e")      // c c c e      -> 4 equal steps
```

So `note("c*3 e")` gives 2 steps (first step contains 3 notes), while `note("c!3 e")` gives 4 steps.

For a lone `c`, both sound identical (three evenly spaced c's per cycle), but they differ once combined with other steps.

Also: `c _` or `c@3` stretch/elongate a step (weight), and `c!` alone (no number) repeats once = `c c`.
