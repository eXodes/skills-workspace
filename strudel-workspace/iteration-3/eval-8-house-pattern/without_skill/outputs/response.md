# House pattern in Strudel (124 BPM)

```javascript
setcps(124/60/4)

$: s("bd*4").bank("RolandTR909").gain(0.9)                       // four on the floor

$: s("~ cp ~ cp").bank("RolandTR909")                             // clap on 2 and 4

$: s("~ hh ~ hh ~ hh ~ hh").bank("RolandTR909").gain(0.6)         // offbeat open-ish hats

$: s("hh*16").bank("RolandTR909").gain("[.3 .15]*8")              // ghost hats

$: note("c2 ~ c2 [~ c2] eb2 ~ c2 ~")                              // bassline
  .s("sawtooth").lpf(sine.range(300, 900).slow(8)).lpq(6)
  .decay(.15).sustain(0.2).gain(0.7)

$: note("<[c4,eb4,g4,bb4] [ab3,c4,eb4,g4] [bb3,d4,f4,a4] [g3,bb3,d4,f4]>")   // chords
  .s("triangle").attack(.01).release(.3).room(.4).gain(0.4)
  .struct("~ x ~ x ~ x ~ x")

$: n("0 2 4 [7 4] 2 ~ 4 5").scale("C5:minor")                    // melody
  .s("square").lpf(2500).delay(.4).delaytime(.1875).delayfeedback(.4)
  .room(.3).gain(0.4)
```

## How it fits
- **Tempo**: `setcps(bpm/60/4)` sets cycles per second for 4/4.
- **Drums**: kick on every beat, clap on 2/4, offbeat hats = the house core.
- **Bass**: C minor, syncopated, filtered saw with a slow sweep.
- **Chords**: stabs on offbeats for the classic house feel.
- **Melody**: C minor scale degrees so it stays in key.

Variations: `.sometimes()`, `.every(4, x => x.rev())`, mute a line by prefixing `_$:`, or arrange with `.mask("<0 1 1 1>")`.
