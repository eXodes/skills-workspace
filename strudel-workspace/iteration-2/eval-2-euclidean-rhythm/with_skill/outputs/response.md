`(3,8)` is a euclidean rhythm: 3 hits spread as evenly as possible over 8 steps.

```javascript
s("bd(3,8)")
// same as:
s("bd ~ ~ bd ~ ~ bd ~")
```

The syntax is `(beats, segments, offset)`:

- **beats**: how many events to play.
- **segments**: how many equal slots the cycle is divided into.
- **offset** (optional): rotates the pattern start by that many steps.

```javascript
s("bd(3,8,0), hh cp")   // no rotation
s("bd(3,8,3), hh cp")   // shifted by 3 steps
```

`(3,8)` is the well-known Cuban tresillo. Other common ones:

```javascript
s("bd(5,8)")    // 5 over 8, world-music staple
s("hh(7,16)")   // 7 over 16
```

A small layered kit:

```javascript
s("bd(3,8), hh(5,8), sd(2,8,2)")
```

Things to try: patterned offsets, e.g. `s("bd(3,8,<0 2 4>)")`, or swap the sound for a note: `note("c2(3,8)").s("sawtooth")`.

References read: `references/mini-notation.md`, `references/recipes.md`
