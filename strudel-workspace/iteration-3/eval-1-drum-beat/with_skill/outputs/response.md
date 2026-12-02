Here is a basic beat. Paste it into https://strudel.cc/ and hit play.

```javascript
setcpm(120/4)   // 120 BPM, one cycle = one 4/4 bar
$: s("bd*4")              // kick on every beat
$: s("~ sd ~ sd")         // snare on beats 2 and 4
$: s("hh*8")              // closed hats on 8ths
```

Or as one line (comma plays layers at the same time):

```javascript
s("bd*4, ~ sd ~ sd, hh*8")
```

## What each piece does

- `s()` plays samples by name: `bd` = kick, `sd` = snare, `hh` = closed hi-hat (`oh` = open hat, `cp` = clap, `rim` = rimshot).
- `*4` plays the sound 4 times per cycle. `~` is a rest.
- `,` layers patterns on top of each other.
- `$:` runs each line as its own pattern. Prefix with `_$:` to mute one.
- `setcpm(120/4)` sets tempo (cycles per minute).

## Try these

```javascript
// Different drum machine
s("bd*4, ~ sd ~ sd, hh*8").bank("RolandTR909")

// Open hat on the off-beats and some variation
s("bd*4, ~ sd ~ [sd cp], [~ oh]*4, hh*8").bank("RolandTR808")

// Quieter, accented hats
s("hh*8").gain(".4 1 .4 1 .4 1 .4 1")
```

---
Reference files read: `references/sounds-samples.md`, `references/recipes.md` (SKILL.md also read).
