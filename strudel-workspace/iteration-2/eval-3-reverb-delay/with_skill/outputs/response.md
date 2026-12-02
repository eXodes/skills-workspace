Chain `.room()` for reverb and `.delay()` for delay onto your pattern:

```javascript
note("c e g b").s("piano").room(.5).delay(.4)
```

Both take a level from 0 to 1.

**Reverb**

```javascript
note("c e g b").s("piano").room(.6).rsize(4)   // rsize (0-10) = room size
note("c e g b").s("piano").room("<0 .3 .6 1>") // patterned per cycle
```

- `room` is the amount of reverb.
- `rsize` (also `roomsize`, `sz`) is the room size. Changing it recalculates the reverb, so don't pattern it quickly.
- `rfade` sets the fade time, and `rlp` sets a lowpass on the reverb.

**Delay**

```javascript
note("c e g b").s("piano").delay(.5).delaytime(.25).delayfeedback(.5)
// shorthand "level:time:feedback"
note("c e g b").s("piano").delay("0.5:0.25:0.5")
```

- `delaytime` (`delayt`, `dt`) is the time in seconds.
- `delayfeedback` (`delayfb`, `dfb`) is the repeat amount. Keep it below 1, or it runs away.

**Gotcha: orbits.** Reverb and delay are shared per orbit (default orbit 1). If two patterns use different reverb or delay settings, they conflict. Put them on separate orbits:

```javascript
$: note("c e g b").s("piano").room(.6).orbit(1)
$: s("hh*8").delay(.5).delaytime(.125).orbit(2)
```

Try also a dub-style long delay: `.delay(.6).delaytime(3/8).delayfeedback(.7)`.

References read: `references/effects.md`
