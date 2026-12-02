Strudel has built-in oscillators, so use `note()` for pitch and `s()` for the waveform: `sine`, `sawtooth`, `square`, `triangle`.

Classic synth bass:

```javascript
note("g1 bb1 <c2 eb2> d2")
  .s("sawtooth")
  .lpf(400).lpq(8)
  .lpenv(4)
```

What it does:

- `s("sawtooth")` is the bright, buzzy oscillator that bass sounds are built from.
- `.lpf(400)` is a low-pass filter that darkens it.
- `.lpq(8)` adds resonance.
- `.lpenv(4)` makes the filter open and close with each note (depth in octaves). This gives it the "pluck".

Fatter version, two oscillators plus a sub:

```javascript
note("<[c2 c3]*4 [bb1 bb2]*4 [f2 f3]*4 [eb2 eb3]*4>")
  .s("sawtooth, square")
  .lpf(500).lpenv(3).lpd(.15)
  .decay(.2).sustain(.4)
```

Or add a detuned copy for a chorus: `.add(note("0,.1")).s("sawtooth")`.

Sub bass: `note("c2*4").s("sine").pdec(.3).penv(12).gain(.8)`.

Other options:

- FM bass: `.fm(4).fmh(1.5)`
- Wavetable: `samples('github:bubobubobubobubo/dough-waveforms')` then `.s("wt_dbass")`
- Sampled synth: `.s("gm_synth_bass_1")`

Try changing the waveform to `square`, or sweeping the filter: `.lpf(sine.range(200,1200).slow(4))`.

References read: `references/synths.md`, `references/effects.md`, `references/recipes.md`
