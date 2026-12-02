# Synth bass in Strudel

Built-in waveforms: `sine`, `sawtooth`, `square`, `triangle` (use with `.s()`), plus noise (`white`, `pink`, `brown`).

```javascript
note("c2 c2 eb2 g2")
  .s("sawtooth")
  .lpf(400)            // low-pass filter, tames the highs
  .lpq(8)              // resonance
  .lpenv(4)            // filter envelope depth
  .attack(0.01)
  .decay(0.2)
  .sustain(0.3)
  .release(0.1)
  .gain(0.8)
```

Classic fat bass: layer saw + square, or detune:

```javascript
note("<c2 c2 eb2 f2>*4")
  .s("sawtooth")
  .detune(.5)
  .lpf(sine.range(200, 1200).slow(4))   // moving filter sweep
  .lpq(10)
  .distort(.3)
```

```javascript
note("c2 [~ c2] eb2 g1").s("square").lpf(300).decay(.15).sustain(0)
```

## Tips
- Keep notes in octave 1-2 for bass.
- `.lpf` + short `.decay` with low `.sustain` gives a plucky bass.
- `.sub()` / `.add(note(-12))` layers an octave below.
- Use `.fm(2)` for FM synth tones, `.s("sawtooth,square")` to stack waveforms (comma layers).
- Use `.legato(1)` for smooth, connected notes.
