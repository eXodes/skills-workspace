Chain `.room()` for reverb and `.delay()` for delay onto your pattern:

```javascript
note("c e g b").s("piano").room(.5).delay(.4)
```

## Reverb

- `.room(0-1)` sets reverb level. Optional size: `.room("0.8:4")`.
- `.roomsize(0-10)` (alias `rsize`, `sz`) sets room size. Changing it recalculates the reverb, so use it sparingly.
- `.roomfade()`, `.roomlp()`, `.roomdim()` shape the tail.

```javascript
note("c e g b").s("piano").room(.8).roomsize(4)
```

## Delay

- `.delay(0-1)` sets delay level. Shorthand `"level:time:feedback"`: `.delay("0.5:0.25:0.6")`.
- `.delaytime(seconds)` (alias `dt`) sets the gap between echoes.
- `.delayfeedback(0-<1)` (alias `dfb`) sets how many repeats. Keep it below 1 or it runs away.

```javascript
note("c e g b").s("piano")
  .room(.5).roomsize(3)
  .delay(.4).delaytime(.25).delayfeedback(.5)
```

## Gotchas

- Reverb and delay share an **orbit** (default 1). If two patterns use different reverb/delay settings, put them on separate orbits: `.orbit(2)`.
- Effects are patternable: `.room("<0 .3 .8>")` changes per cycle.

```javascript
$: note("c e g b").s("piano").room(.6).delay(.4).delaytime(.125).delayfeedback(.5)
$: s("bd sd").room(.1).orbit(2)
```

---
Reference files read: `references/effects.md` (SKILL.md also read).
