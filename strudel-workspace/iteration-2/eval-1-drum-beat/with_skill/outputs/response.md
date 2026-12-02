Paste this into the Strudel REPL (https://strudel.cc/) and hit play:

```javascript
setcpm(100/4)
$: s("bd*4, [~ sd]*2, hh*8").bank("RolandTR909")
```

What each piece does:

- `bd*4` plays the kick 4 times per cycle (four-on-the-floor).
- `[~ sd]*2` is a sub-sequence: a rest, then a snare. Playing it twice per cycle puts the snare on beats 2 and 4.
- `hh*8` plays eight closed hi-hats per cycle (eighth notes).
- The commas stack all three layers so they play at the same time.
- `.bank("RolandTR909")` swaps the drum kit. Try `RolandTR808` or `RolandTR707`.
- `setcpm(100/4)` sets 100 BPM, with one cycle equal to one 4/4 bar.

Sound names: `bd` kick, `sd` snare, `hh` closed hat, `oh` open hat, `cp` clap, `rim` rimshot.

Each drum on its own line, which is easier to mute (`_$:`) while you play:

```javascript
setcpm(100/4)
$: s("bd*4")
$: s("~ sd ~ sd")
$: s("hh*8").gain(".4 1")
```

Variations to try:

- Open hat on the off-beats: `s("bd*4, [~ sd]*2, hh*8, [~ oh]*4").bank("RolandTR909")`
- Accent hats with `.gain(".4 1")`.
- A syncopated kick: `s("bd [~ bd] ~ bd, [~ sd]*2, hh*8")`.
- A euclidean hat: `hh(5,8)`.

References read: `references/sounds-samples.md`, `references/recipes.md`
