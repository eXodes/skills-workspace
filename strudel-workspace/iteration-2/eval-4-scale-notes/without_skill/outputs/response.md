# Playing in C minor

Write scale degrees as numbers and use `.scale()`:

```javascript
n("0 2 4 7 4 2").scale("C:minor").s("piano")
```

Every number maps to a note in the scale, so nothing is out of key. `0` is C, `1` is D, `2` is Eb, `3` is F, `4` is G, `5` is Ab, `6` is Bb, `7` wraps to C an octave up. Negatives go down.

## Specify the octave
```javascript
n("0 2 4 7").scale("C4:minor")
```

## Other variants
- `C:minor` (natural minor), `C:harmonic minor`, `C:melodic minor`
- `C:minor pentatonic` is very safe for melodies
- Change key per cycle: `.scale("<C:minor G:minor>")`

## Note
`note("c e g")` plays exact pitches and ignores the scale. Use `n(...)` with `.scale(...)`.
