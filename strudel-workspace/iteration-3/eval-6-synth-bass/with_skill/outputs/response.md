Strudel has built-in oscillators you pick with `s()`: `sawtooth`, `square`, `triangle`, `sine`. Add a low-pass filter envelope and you get a classic synth bass.

```javascript
note("g1 bb1 <c2 eb2> d2")
  .s("sawtooth").lpf(400).lpenv(4)
```

## What each piece does

- `note("g1 bb1 ...")` sets pitch. Low octaves (1-2) give bass range.
- `.s("sawtooth")` chooses the waveform. Saw is bright and buzzy, the classic bass base.
- `.lpf(400)` is the filter cutoff in Hz. Lower is darker.
- `.lpenv(4)` sweeps the cutoff upward by 4 octaves at each note start for the "pluck" (add `.lpd(.1)` to control how fast it drops).

## Variations

```javascript
// Resonant, with attack and decay on the filter
note("g1 bb1 <c2 eb2> d2").s("sawtooth").lpq(8)
  .lpf(400).lpa(.1).lpd(.1).lpenv(4)

// Fat: layer saw and square
note("<g1 bb1 d2 f1>").s("sawtooth, square")

// Detuned copy for chorus width
note("<g1 bb1 d2 f1>").add(note("0,.1")).s("sawtooth")

// Sub bass: sine with a pitch drop
note("c2*4").s("sine").pdec(.3).penv(12).gain(.8)

// FM growl
note("g1 bb1 d2 f1").fm(4).fmh("<1 2 1.5>")
```

Other sources if you want to explore: noise (`white`, `pink`, `brown`), FM (`.fm`, `.fmh`), wavetables (`wt_` samples), ZZFX (`z_sawtooth`).

---
Reference files read: `references/synths.md`, `references/recipes.md` (SKILL.md also read).
