Use `n()` with scale degrees plus `.scale()`. Degrees map onto the scale, so every note is in key.

```javascript
n("0 2 4 7").scale("C:minor").s("piano")
```

Scale format is `"Root:type"`: `"C:minor"`, `"A2:minor:pentatonic"`, `"D:dorian"`. Add an octave to the root to place it (`"C4:minor"`).

## How it works

- `0` is the root (C), `1` is D, `2` is Eb, and so on. Degrees above 7 or below 0 wrap into other octaves (`-1` = Bb below).
- You write degrees, not note names, so you cannot hit a wrong note.
- `n()` picks the degree and `.scale()` converts it to a pitch. Use `note()` only when you want raw note names.

## Try these

```javascript
// Chord tones stacked with [,] and a progression via < >
n("0 2 4 <[6,8] [7,9]>").scale("C:minor").s("piano")

// Pentatonic minor (very hard to play badly)
n("0 2 4 6 7 9").scale("C:minor:pentatonic").s("piano")

// Random notes, always in key
n(irand(8)).segment(8).scale("C:minor").s("piano")

// Change scale per 4 cycles
n("0 2 4 6").scale("<C:minor D:dorian>/4").s("piano")
```

Use `.add()` to transpose within the scale (adds degrees):

```javascript
n("0 2 4").scale("C:minor").add(note("<0 1>/8"))
```

---
Reference files read: `references/patterns-functions.md`, `references/mini-notation.md` (SKILL.md also read).
