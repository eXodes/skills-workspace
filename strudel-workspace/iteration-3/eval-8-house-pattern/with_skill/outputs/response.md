A full four-on-the-floor house sketch at 124 BPM in A minor:

```javascript
setcpm(124/4)

// Drums
$: s("bd*4, [~ cp]*2, [~ hh]*4, hh*8").bank("RolandTR909").gain(.9)

// Bassline: offbeat saw with a filter pluck
$: note("<a1 a1 f1 g1>*4")
  .s("sawtooth").lpf(300).lpenv(4).lpd(.1)
  .gain(.8).orbit(2)

// Chords
$: n("<[0,2,4] [-2,0,2] [-4,-2,0] [-3,-1,1]>")
  .scale("A3:minor").s("sawtooth")
  .lpf(1200).attack(.01).release(.3)
  .room(.4).gain(.4)

// Melody
$: n("0 ~ 2 4 ~ 7 4 ~")
  .scale("A4:minor:pentatonic").s("triangle")
  .delay(.4).delaytime(.1875).delayfeedback(.4)
  .room(.3).gain(.5)
```

## What is going on

- **Drums**: `bd*4` is the four-on-the-floor kick, `[~ cp]*2` is the clap on beats 2 and 4, `[~ hh]*4` is the off-beat hats, `hh*8` adds 8ths. The TR909 bank gives the classic house sound.
- **Bass**: `<...>*4` steps through a chord root per cycle, 4 hits each. `lpf(400)` + `lpenv(4)` gives the pluck.
- **Chords**: scale degrees (`n()` + `.scale()`) keep everything in A minor; `[0,2,4]` stacks a triad.
- **Melody**: pentatonic minor scale so nothing clashes; `delaytime(.1875)` is a dotted-8th echo, a house staple.
- `$:` runs each part in parallel; mute one with `_$:`.

## Try these

```javascript
// Sidechain-style pump on the bass: duck orbit 2 from the kick
$: s("bd*4").bank("RolandTR909").duckorbit(2).duckattack(.2).duckdepth(.8)

// Variation every 4th cycle
$: s("bd*4, [~ cp]*2, [~ hh]*4").bank("RolandTR909").every(4, x => x.fast(2))

// Euclidean percussion layer
$: s("rim(5,8,2)").bank("RolandTR909").gain(.5)
```

---
Reference files read: `references/recipes.md`, `references/sounds-samples.md`, `references/patterns-functions.md`, `references/synths.md`, `references/effects.md` (SKILL.md also read).
