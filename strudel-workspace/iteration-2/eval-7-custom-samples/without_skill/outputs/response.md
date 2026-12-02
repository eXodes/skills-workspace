# Load samples from GitHub in Strudel

Use `samples()` with a `github:` shorthand:

```javascript
samples('github:username/repo')
s("mykick mysnare")
```

Optional branch: `samples('github:username/repo/main')`.

## Folder layout
The repo is scanned: each folder name becomes a sample name, and the files inside are indexed by `:n`.

```
repo/
  kick/a.wav b.wav
  snare/x.wav
```

```javascript
samples('github:username/repo')
s("kick:1 snare")
```

## strudel.json
Put a `strudel.json` mapping names to files at the repo root for full control:

```json
{
  "_base": "https://raw.githubusercontent.com/username/repo/main/",
  "bass": ["bass/1.wav", "bass/2.wav"],
  "hit": "hit.wav"
}
```

Then `samples('github:username/repo')`.

## Other sources
- Any URL pointing to a strudel.json: `samples('https://example.com/strudel.json')`.
- Direct map: `samples({ kick: 'kick.wav' }, 'https://example.com/samples/')`.

Files must be served with CORS enabled (raw.githubusercontent.com is).
