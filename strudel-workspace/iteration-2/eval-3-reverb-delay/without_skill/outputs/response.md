# Reverb and delay in Strudel

Chain `.room()` for reverb and `.delay()` for delay:

```javascript
note("c e g b")
  .s("piano")
  .room(0.5)       // reverb amount
  .size(4)         // room size / decay
  .delay(0.5)      // delay level
  .delaytime(0.25) // seconds between echoes
  .delayfeedback(0.5)
```

## Parameters
- `.room(0-1)`: reverb send level.
- `.size(n)` (alias `.roomsize`): reverb length. Larger is longer.
- `.delay(0-1)`: delay level (wet amount).
- `.delaytime(s)`: time between repeats.
- `.delayfeedback(0-1)`: how many repeats. Keep it below 1 or it runs away.

Shorthand: `.delay("0.5:0.25:0.5")` sets level, time and feedback together.

Patterns work too: `.room("<0 0.5 0.8>")` changes each cycle.
