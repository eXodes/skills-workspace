Use `samples()` with the `github:` shortcut:

```javascript
samples('github:tidalcycles/dirt-samples')
s("bd sd bd sd, hh*16")
```

Format: `github:user/repo` (main branch) or `github:user/repo/branch`.

**Requirement:** the repo needs a `strudel.json` at its root, mapping sound names to files:

```json
{
  "_base": "https://raw.githubusercontent.com/user/repo/main/",
  "kick": "kick/kick1.wav",
  "snare": ["snare/s1.wav", "snare/s2.wav"]
}
```

An array gives several variations: pick with `s("snare:1")` or `n(1).s("snare")`. Samples are zero-indexed.

**No `strudel.json`?** Point `samples()` at the files directly with a base URL:

```javascript
samples({
  kick: 'kick/kick1.wav',
  snare: ['snare/s1.wav', 'snare/s2.wav'],
}, 'https://raw.githubusercontent.com/user/repo/main/')

s("kick snare:1 kick snare:0")
```

You can also point at a hosted `strudel.json` URL: `samples('https://raw.githubusercontent.com/user/repo/main/strudel.json')`.

Other sources: your disk (REPL `sounds` tab, `import-sounds`), a local server with `npx @strudel/sampler`, or `samples('shabda:bass:4')` for freesound.org.

Tip: call `samples()` once at the top of your code, before the patterns that use the names.

References read: `references/sounds-samples.md`
