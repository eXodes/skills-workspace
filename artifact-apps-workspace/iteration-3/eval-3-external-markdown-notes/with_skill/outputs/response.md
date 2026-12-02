# Markdown notes desktop app (for external clients)

Code: `index.html` in this folder (single file, not published).

## Tier picked: Default, no permissions

Clients are outside your company, so `full-access` is not an option. It can only be allowed by the author (personal plans) or by people inside the author's organization. For your clients the dialog would have no Allow button and the state would read `"unavailable"`. So `fs.readFile` and `fs.writeFile` are out. The manifest declares nothing, and the app still installs and gets its own window and icon.

## How it works without `fs`

| Need | Substitute |
|---|---|
| Open a `.md` file | `<input type="file">` plus drag and drop. `file.text()` loads it into the editor. |
| Edit | Textarea with a live preview. The preview uses a small built-in renderer and escapes HTML. |
| Save | `downloads.save({filename, data})` (a confirm dialog, then the file lands in Downloads). Falls back to an anchor download. Cmd/Ctrl+S works too. |

## Limits to tell clients

- **Save writes a copy to Downloads.** It does not overwrite the original in place, because that needs `fs.writeFile`, which they cannot have. They replace the original file themselves. A same-name file may get a suffix.
- No path, no folder browsing, no recent files. They pick each file again.
- Installing needs the Claude desktop app (macOS or Windows), signed in and online. Clients need a Claude account to open the artifact.
- If you want true in-place saves, the app has to be Electron or Tauri. That is outside what artifact apps do.

## Behaviors that follow the skill

- Module is feature-detected with `desktop?.window`, not `if (desktop)`.
- An Install button shows only when `install.state()` is `"available"`, and `install.request()` is called from the click.
- Dock icon is drawn on a 256px canvas on load.
- `window.setOptions` is called once, with constant options (no reload loop).
- Every desktop call is caught and the status line names what is unavailable.
- Unsaved edits are guarded by a second action, not `confirm()`, because `confirm()` opens nothing in an artifact.
- No CDN scripts.

## Open points

- The `downloads` capability must be declared when publishing: `capabilities: {desktop: {}, downloads: {}}`. I did not read `api.md`, so check the exact `downloads.save` signature against the platform's type definitions.
- The markdown renderer covers headings, bold, italic, code, links and lists only. Swap in a library if clients need tables or full CommonMark (this adds a CDN script, which is fine here since there is no full access).

## Reference files read

- `SKILL.md`
- `references/without-full-access.md`
- `references/permissions.md`
