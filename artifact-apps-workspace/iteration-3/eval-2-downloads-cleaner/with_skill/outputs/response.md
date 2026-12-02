# Downloads Cleaner (artifact app)

Code: `index.html` in this folder (single file, no CDN scripts).

## Tier picked: Full access

The app must read `~/Downloads` and trash files at real paths, which a file picker can't do. So the manifest declares only `full-access`:

```html
<script type="application/json" id="claude-artifacts-manifest">{"permissions": ["full-access"]}</script>
```

**Constraint:** full access is allowed only for the artifact's author on personal plans (Free, Pro, Max, Ultra). On Team or Enterprise, an admin must enable it. You said it's just for you, so this fits. If anyone else installs it, they get no Allow button and the app shows a message. For that case a no-full-access version would need a folder picker, which can't trash files.

## What it does

- Lists top-level items in `~/Downloads` older than N days (default 90, editable), oldest first. It shows name, last-modified date, age and size.
- Everything is preselected. Untick what you want to keep.
- "Move selected to Trash" shows a confirmation panel first: what will happen, how many items. Only the second button deletes.
- Deletion uses `shell.trashItem`, so it is recoverable. It never uses `fs.rm`. If trashing fails, the failure is reported and nothing falls back to permanent delete.
- Each item is re-checked with `lstat` just before trashing. If it changed since the scan, it is skipped.
- Then it rescans and reports moved and failed items.

## Design notes

- Permission is requested from a click ("Allow access and scan"). On load it only reads `permissions.state("full-access")`, so there is no `ENOTSUP` during install. If the state is `denied`, a button calls `permissions.manage()`.
- Features are detected with `desktop?.fs`, not `if (desktop)`. In a plain browser the page says to use the installed app. The Install button shows only when `install.state()` is `"available"`.
- Every call is caught and its error message is shown.
- Uses `lstat`, so symlinks are not followed.
- Age is measured from the item's modified time. A folder's mtime changes only when its direct children change, so an old folder with recently edited inner files can still show as old. Check folders before trashing.
- Dotfiles such as `.DS_Store` are skipped.
- Folder sizes show "folder" and are not totalled. Computing them would need a recursive scan.
- Paths use `~/Downloads`, which the API resolves on Mac and Windows.

## How to use

1. Publish as an artifact with `capabilities: {desktop: {}}`.
2. Click "Install as app" in the Claude desktop app.
3. Click "Allow access and scan" and accept the full-access prompt. It asks again after every new published version.

## Assumptions to check

- `fs.readdir` entries carry `name` (the code also accepts plain strings), and `fs.lstat` returns `mtimeMs` or `mtime`, `size`, and a boolean `isDirectory`. I couldn't verify these against the platform's `desktop.d.ts`, which was not available. If it disagrees, adjust the `mtime()` helper and the `readdir` loop.
- Not run: no artifact tools were called, per the task.

## Reference files read

- `SKILL.md`
- `references/api.md`
- `references/permissions.md`
