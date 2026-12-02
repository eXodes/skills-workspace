A house loop at 124 BPM: four-on-the-floor kick, offbeat hats, a clap on 2 and 4, an offbeat bassline and a minor chord melody. Paste it into https://strudel.cc/ and play.

```javascript
setcpm(124/4)

// drums
$: s("bd*4, [~ cp]*2, [~ hh]*4, oh(3,8,2)").bank("RolandTR909")

// bassline: offbeat, filter pluck
$: note("<c2 c2 bb1 ab1>*4")
  .struct("~ x ~ x")
  .s("sawtooth")
  .lpf(500).lpq(6).lpenv(3).lpd(.1)
  .decay(.15).sustain(0)
  .gain(.8)

// chords
$: n("<[0,2,4] [0,3,5] [-1,1,3] [-2,0,2]>")
  .scale("C4:minor")
  .s("sawtooth").lpf(1200).release(.3)
  .gain(.3).room(.4)

// melody
$: n("0 ~ 2 4 ~ 7 ~ 4")
  .scale("C5:minor:pentatonic")
  .s("triangle")
  .delay(.4).delaytime(3/16).delayfeedback(.4)
  .room(.3)
  .gain(.5)
```

How it fits together:

- `setcpm(124/4)` gives 124 BPM, one cycle per bar.
- Drums: `bd*4` kick on every beat, `[~ cp]*2` clap on 2 and 4, `[~ hh]*4` hats on the offbeats, and a euclidean open hat for groove.
- Bass: `<...>*4` walks a four-chord progression, one chord per cycle, with 4 notes each. `.struct("~ x ~ x")` keeps only the offbeats. `lpenv` gives the pluck.
- Chords: `n()` with stacked degrees and `.scale("C4:minor")`, which keeps everything in key. `<>` changes chord every cycle.
- Melody: a pentatonic scale is safe for improvising. The delay gives the usual house echo.
- Each `$:` is its own layer: prefix with `_$:` to mute one.

Variations:

- Sidechain pump: give the chords `.orbit(2)` and add `.duckorbit(2).duckattack(.2).duckdepth(1)` to the kick.
- Filter sweep on the chords: `.lpf(sine.range(400,2000).slow(8))`.
- Drop the melody every few cycles: `.every(4, x => x.gain(0))`.
- Use `.sometimes(...)` or `?` for random hat drops.

References read: `references/recipes.md`, `references/sounds-samples.md`, `references/patterns-functions.md`, `references/effects.md`, `references/mini-notation.md`
