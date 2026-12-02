Both give you 3 notes, but they divide time differently.

- `*` (multiply) **speeds up**: squeezes 3 repeats into the **same slot** the event occupied.
- `!` (replicate) **adds slots**: repeats the event at the **same speed**, so the sequence gets longer and each step shrinks.

```javascript
note("c*3 e")   // c c c in the first half, e in the second half
note("c!3 e")   // c  c  c  e, four equal slots
```

On their own, `note("c*3")` and `note("c!3")` sound identical: 3 equal c's per cycle. The difference only shows up when there are other events next to them (see above).

## Other uses

```javascript
s("hh*8")                  // 8 hats per cycle
s("[bd sd]*2")             // multiply a whole group
note("<[g3,b3,e4]!2 [a3,c3,e4]>")   // chord plays twice at normal speed, then the next
```

`/` is the inverse of `*` (slow down): `note("[c e g]/2")` plays across two cycles.

## Try this

Compare the two while looping:

```javascript
$: note("c*3 e").s("piano")
_$: note("c!3 e").s("piano")   // remove the _ to swap
```

---
Reference files read: `references/mini-notation.md` (SKILL.md also read).
