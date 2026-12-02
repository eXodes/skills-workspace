# Basic drum beat in Strudel

```javascript
stack(
  s("bd ~ ~ ~ bd ~ ~ ~"),          // kick on beats 1 and 3
  s("~ ~ sd ~ ~ ~ sd ~"),          // snare on beats 2 and 4 (backbeat)
  s("hh*8").gain(0.6)              // eighth-note hi-hats
)
```

Shorter form with `$:` blocks, each runs in parallel:

```javascript
$: s("bd ~ ~ ~ bd ~ ~ ~")
$: s("~ ~ sd ~ ~ ~ sd ~")
$: s("hh*8").gain(0.6)
```

Or a single mini-notation line:

```javascript
s("bd hh sd hh, bd hh sd hh")   // comma = layers in parallel
s("[bd, hh*2] [sd, hh*2]")      // groups
```

## Notes
- Each cycle is split evenly among the steps: `bd ~ ~ ~` divides it in 4, `~` is a rest.
- `*n` speeds up a step: `hh*8` plays 8 hats per cycle.
- `,` plays patterns at the same time. `stack()` does the same in JS.
- Use `.bank("RolandTR909")` to pick a drum machine: `s("bd sd hh").bank("RolandTR909")`.
- Tweak with `.gain()`, `.speed()`, `.slow(2)` etc.
- Add swing/variation: `s("hh*8").gain("[.8 .4]*4")`, or `.sometimes(x => x.speed(1.5))`.
