# `(3,8)` is a Euclidean rhythm

`bd(3,8)` = **3 hits spread as evenly as possible across 8 steps**. Format: `(pulses, steps)`.

Result: `x . . x . . x .` (the classic tresillo), i.e. `bd ~ ~ bd ~ ~ bd ~`.

```javascript
s("bd(3,8)")        // 3 kicks over 8 steps
s("bd(3,8,2)")      // optional 3rd arg = rotation: shift pattern 2 steps
s("hh(5,8)")        // 5 over 8
s("bd(<3 5>,8)")    // alternate 3 and 5 each cycle
```

## Other common ones
- `(2,5)`: x . x . .
- `(5,8)`: x . x x . x x .
- `(7,16)`: dense, African-style rhythm
- `(4,4)`: four on the floor

Works on anything in mini-notation: `note("c(3,8)")`, `s("[bd sd](3,8)")`.
Also available as functions: `.euclid(3,8)` and `.euclidRot(3,8,2)`.
