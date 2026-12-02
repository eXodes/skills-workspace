`(3,8)` is a **Euclidean rhythm**: 3 hits spread as evenly as possible over 8 steps.

```javascript
s("bd(3,8)")
// same as:
s("bd ~ ~ bd ~ ~ bd ~")
```

Syntax is `(beats, segments, offset)`:
- **beats**: how many events to play
- **segments**: how many equal slots the cycle is divided into
- **offset** (optional): rotates the pattern start

The offset shifts the pattern:

```javascript
s("bd(3,8,0), hh cp")   // offset 0
s("bd(3,8,3), hh cp")   // starts 3 steps later
```

## Try these

```javascript
s("bd(5,8)")                         // 5 over 8, common in world music
s("bd(3,8), hh(5,8), sd(2,8,2)")     // layered euclidean drums
s("hh(7,16)")                        // dense 16-step hats
s("bd(<3 5>,8)")                     // alternate every cycle (patterns work as arguments)
```

(3,8) is the well-known tresillo / Cuban rhythm, so it feels familiar even if you have not heard the name.

---
Reference files read: `references/mini-notation.md` (SKILL.md also read).
