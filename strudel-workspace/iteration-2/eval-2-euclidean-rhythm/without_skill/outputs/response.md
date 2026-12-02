# `(3,8)` is a Euclidean rhythm

`bd(3,8)` spreads **3 hits as evenly as possible over 8 steps**. Format: `(pulses, steps)`.

```javascript
s("bd(3,8)")   // x . . x . . x .
```

This is the classic tresillo pattern.

## Optional third argument: rotation
`bd(3,8,2)` shifts the pattern by 2 steps.

```javascript
s("bd(3,8,2)")
```

## More examples
- `bd(5,8)` : x . x x . x x .
- `hh(7,16)` : busy hats
- `sd(2,5)` : 2 hits over 5 steps

Combine layers:

```javascript
s("bd(3,8), hh(5,8), sd(2,8,4)")
```

Pulses and steps can also be patterns: `s("bd(<3 5>,8)")` alternates 3 and 5 pulses each cycle.
