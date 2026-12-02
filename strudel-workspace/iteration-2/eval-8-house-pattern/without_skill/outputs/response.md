# House pattern in Strudel (124 bpm)

```javascript
setcps(124/60/4)

$: stack(
  // drums
  s("bd*4").bank("RolandTR909").gain(0.9),
  s("~ cp ~ cp").bank("RolandTR909").room(0.2),
  s("~ oh").fast(4).bank("RolandTR909").gain(0.5),
  s("hh*8").bank("RolandTR909").gain("0.4 0.6").degradeBy(0.1),

  // bassline (offbeat)
  note("~ c2 ~ c2 ~ eb2 ~ g1")
    .s("sawtooth").lpf(300).lpenv(2).decay(0.15).sustain(0).gain(0.8),

  // chords / stab
  n("<[0,2,4] [-1,1,3] [-2,0,2] [-1,1,3]>")
    .scale("C4:minor").s("square").lpf(1200)
    .decay(0.2).sustain(0).room(0.4).delay(0.3).gain(0.4),

  // melody
  n("0 ~ 2 ~ 4 2 ~ 7")
    .scale("C5:minor").s("triangle")
    .delay(0.4).delaytime(0.1875).delayfeedback(0.4)
    .room(0.3).gain(0.5)
)
```

## Why it feels like house
- Four-on-the-floor kick (`bd*4`), clap on 2 and 4, open hat on the offbeat.
- Tempo around 120-128 bpm via `setcps(bpm/60/4)`.
- Offbeat bass and short chord stabs in a minor key.
- Reverb and delay on melody for space.

Tweak: swap the scale, change `lpf` values, or add `.sometimes(x => x.add(note(12)))` for variation.
