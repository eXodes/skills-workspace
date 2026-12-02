# Loading your own samples from GitHub

Use `samples()` with a `github:` shortcut:

```javascript
samples('github:username/repo')
s("mysample")
```

With a branch / subfolder:

```javascript
samples('github:username/repo/main')
```

## Repo layout
The repo needs a `strudel.json` at its root mapping sample names to files:

```json
{
  "_base": "https://raw.githubusercontent.com/username/repo/main/",
  "kick": "drums/kick.wav",
  "snare": ["drums/snare1.wav", "drums/snare2.wav"]
}
```

Then:

```javascript
samples('github:username/repo')
s("kick snare:1")     // :n picks the nth variation
```

If there is no `strudel.json`, you can pass a map directly:

```javascript
samples({
  kick: 'kick.wav',
  snare: ['snare1.wav', 'snare2.wav']
}, 'https://raw.githubusercontent.com/username/repo/main/')
```

Or pass a URL to a json file: `samples('https://raw.githubusercontent.com/username/repo/main/strudel.json')`.

## Notes
- Files must be publicly accessible and CORS-enabled (raw.githubusercontent.com works).
- Run the `samples(...)` line before the pattern; wait for loading on first play.
- Supported formats: wav, mp3, ogg.
- `.bank()` can select prefixed sample sets.
