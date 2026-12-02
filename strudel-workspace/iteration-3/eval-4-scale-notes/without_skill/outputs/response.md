# Playing in C minor

Use scale degrees with `.scale()` so every note is in key:

```javascript
n("0 2 4 7 4 2").scale("C:minor").s("piano")
```

`n()` numbers are degrees of the scale (0 = root, 1 = second note, ...). Negative numbers and numbers above 6 wrap into other octaves.

```javascript
n("0 [2 4] <7 9> 4").scale("C4:minor").s("sawtooth")
n("0 2 4 6").scale("C:minor")            // C Eb G Bb
n("0 1 2 3 4 5 6 7").scale("C:minor")    // C D Eb F G Ab Bb C
```

## Notes
- Syntax is `"Root:mode"`: `C:minor`, `D:dorian`, `A:minor:pentatonic`, `C2:major`. Octave number goes after the root: `C3:minor`.
- Without scale you would write note names directly: `note("c eb g bb")`.
- Scale name can be patterned: `.scale("<C:minor G:minor>")`.
- Change the register with `.octave(3)` or by the number in the root.
- Transpose in key with `.trans(n)` (semitones) or add to degrees: `n("0 2 4".add(2))` -> `n(...).add(2)`.
