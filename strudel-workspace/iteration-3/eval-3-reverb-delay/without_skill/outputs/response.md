# Reverb and delay in Strudel

```javascript
note("c e g b")
  .s("piano")
  .room(0.5)       // reverb amount (wet level)
  .size(4)         // room size / decay length
  .delay(0.5)      // delay wet level
  .delaytime(0.25) // delay time in cycles
  .delayfeedback(0.5)
```

## Params
- `.room(0-1)`: reverb send level. `.roomsize()` / `.size()` sets length. Also `.roomfade`, `.roomlp`, `.roomdim` for tone.
- `.delay(0-1)`: delay level. `.delaytime(t)` spacing, `.delayfeedback(0-1)` repeats (keep below 1 or it runs away).
- Shorthand: `.delay("0.5:0.25:0.5")` = level:time:feedback. Likewise `.room("0.5:4")` = level:size.
- Patternable: `.room("<0 .5 .9>")`.

Tips: keep feedback under ~0.7; use `.orbit(n)` since delay/reverb settings are shared per orbit, so different settings on different orbits must use different `.orbit()` values.
