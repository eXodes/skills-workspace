Use `samples()`. The shortest way is the `github:` shortcut:

```javascript
samples('github:tidalcycles/dirt-samples')
s("bd sd bd sd, hh*16")
```

`github:user/repo` loads from the `main` branch. For another branch: `github:user/repo/branch`. Your repo needs a `strudel.json` at the root.

## strudel.json format

```json
{
  "_base": "https://raw.githubusercontent.com/you/repo/main/",
  "kick": "kick.wav",
  "snare": ["snare1.wav", "snare2.wav"]
}
```

Then:

```javascript
samples('github:you/repo')
s("kick snare:0 kick snare:1")
```

Arrays let you pick with `:N` or `.n()`. Samples are zero-indexed.

## Other options

Load a JSON file or a raw URL map directly:

```javascript
samples('https://raw.githubusercontent.com/you/repo/main/strudel.json')

samples({
  bassdrum: 'bd/BT0AADA.wav',
  snaredrum: ['sd/rytm-01-classic.wav', 'sd/rytm-00-hard.wav'],
}, 'https://raw.githubusercontent.com/tidalcycles/Dirt-Samples/master/')
s("bassdrum snaredrum:0, hihat*16")
```

- **Local files**: in the REPL, `sounds` tab then `import-sounds` then "import sounds folder". Subfolders become sound names.
- **Local server**: `cd samples && npx @strudel/sampler`, then `samples('http://localhost:5432/')`.
- **Freesound search**: `samples('shabda:bass:4,hihat:4')`.

Check the `sounds` tab to see what loaded.

---
Reference files read: `references/sounds-samples.md` (SKILL.md also read).
