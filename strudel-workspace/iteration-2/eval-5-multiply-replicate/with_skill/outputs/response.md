`*` squeezes more events into the same slot (faster). `!` adds extra copies of the event, each at normal length, so the sequence gets longer.

```javascript
note("c*3")   // 3 notes of c, squeezed into one cycle
note("c!3")   // c c c: 3 slots of c, still one cycle total
```

On their own these sound the same, because a lone step fills the whole cycle either way. The difference shows up when other events share the sequence:

```javascript
note("c*3 e")   // [c c c] e   -> c's squeezed into half the cycle, e gets the other half
note("c!3 e")   // c c c e     -> four equal slots, each 1/4 cycle
```

- `*3` multiplies speed inside one slot. The slot is still 1/2 of the cycle, so the three c's are fast (1/6 each).
- `!3` replicates the step. There are now 4 slots, each 1/4 cycle.

Rule of thumb: `*` = faster within the same slot, `!` = more slots at the same speed.

Related: `@` stretches a step's weight (`c@3 e`), and `/` slows down (`[c d]/2`).

References read: `references/mini-notation.md`
