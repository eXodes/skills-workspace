# Synth bass in Strudel

Built-in waveforms: `sawtooth`, `square`, `triangle`, `sine`. Use `.s()` to pick one and shape it with a low-pass filter and envelope.

```javascript
note("c2 [c2 eb2] g1 bb1")
  .s("sawtooth")
  .lpf(400)           // low-pass cutoff
  .lpenv(3)           // filter envelope depth
  .lpq(8)             // resonance
  .attack(0.01)
  .decay(0.2)
  .sustain(0.3)
  .release(0.1)
  .gain(0.8)
```

## Tips
- Low octaves (`c1` to `c2`) for bass.
- Add `.sub` layering: `.add(note(0))` plus a sine an octave down, or use `stack`.
- Thicker sound: `.s("sawtooth").detune(0.3)` or `.s("supersaw")`.
- Square for a hollow, 8-bit feel: `.s("square").lpf(300)`.
- Sidechain-ish pump: `.gain("0.5 1 1 1")`.

```javascript
stack(
  note("c2 c2 eb2 g1").s("sawtooth").lpf(500),
  note("c1 c1 eb1 g0").s("sine")
)
```
