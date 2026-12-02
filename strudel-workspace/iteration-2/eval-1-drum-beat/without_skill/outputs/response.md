# Basic drum beat in Strudel

```javascript
$: stack(
  s("bd ~ bd ~"),          // kick on beats 1 and 3
  s("~ sd ~ sd"),          // snare on beats 2 and 4
  s("hh*8").gain(0.6)      // eighth-note hi-hats
).bank("RolandTR909")
```

Or with `,` inside one mini-notation string:

```javascript
s("bd ~ bd ~, ~ sd ~ sd, hh*8").bank("RolandTR909")
```

## Notes
- `~` is a rest. `*8` plays a sound 8 times per cycle.
- One cycle = one bar by default; slow down or speed up with `.cpm(120/4)` (cycles per minute).
- `.bank("RolandTR909")` picks a drum machine kit. Try `RolandTR808` too.
- Add an open hat on the offbeats: `s("~ oh ~ oh")`.
- Mute a line by prefixing `_$:` instead of `$:`.
