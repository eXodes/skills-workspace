Use `n()` with scale degrees and `.scale()`. Every number is mapped onto the scale, so nothing can be out of key.

```javascript
n("0 2 4 7").scale("C:minor").s("piano")
```

How it works:

- `n("0 2 4 7")` are scale degrees (0 = root), not note names.
- `.scale("C:minor")` maps them to C minor. The format is `"Root:type"`.
- Degrees past the scale length wrap up an octave, and negatives go below the root.

Add the octave in the root if you need it, for example `"C3:minor"`. Chords and a pattern together:

```javascript
n("0 2 4 <[6,8] [7,9]>").scale("C:minor").s("piano")
```

Other scale names: `major`, `dorian`, `mixolydian`, `minor:pentatonic`, `major:pentatonic`:

```javascript
n("0 2 4 7").scale("C:minor:pentatonic").s("piano")
n("<0 -3>, 2 4 <[6,8] [7,9]>").scale("<C:major D:mixolydian>/4").s("piano")
```

Random notes that stay in key:

```javascript
n(irand(8).segment(8)).scale("C:minor").s("piano")
```

Alternative without scale(): note names directly, e.g. `note("c eb g bb")`, which are the C minor 7 chord tones. `scale()` is safer when you want to improvise or randomise.

References read: `references/patterns-functions.md`, `references/mini-notation.md`
