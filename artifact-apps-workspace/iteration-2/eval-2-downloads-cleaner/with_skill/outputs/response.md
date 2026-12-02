Built as an artifact app: `index.html` in this folder. Not published (per instructions).

**Tier picked: Full access.** The app must read `~/Downloads` and trash files at real paths with no file picker. It is just for you, and you wrote it, so full access is allowed. Manifest declares only `full-access`; capability to publish with is `desktop: {}`.

**What it does**
- On load, checks the `full-access` state. If `prompt`, shows an "Allow file access" button (asked from a click, since asking while the window is hidden at install rejects `ENOTSUP`). If `denied`, shows a button that opens permissions.
- Scans top level of `~/Downloads` with `fs.readdir` + `fs.lstat`. Lists items whose modified time is older than N days (default 90, editable), oldest first, with size and age. Dotfiles are skipped. Folders are listed as one item (size shown as "folder").
- All rows are pre-checked; untick any you want to keep.
- "Clean up selected" shows a confirm panel with count and size. Nothing is deleted until you press "Move to Trash".
- Deletion uses `shell.trashItem`, not `fs.rm`, so everything is recoverable from the Trash. If an item fails to trash, it is reported by name and error code and is not deleted another way. The list rescans afterward.

**Safety and structure choices**
- In-page confirm panel, because `confirm()` does nothing in artifacts.
- `window.setOptions` is called once, with constant options (no reload loop).
- Every desktop call is caught and reports the error.
- Feature-detects `desktop?.fs`. In a plain browser it shows an Install button only when `install.state()` is `"available"`.
- Sets a dock icon from a canvas PNG. No CDN scripts.

**Assumptions to check**
- `lstat` returns `mtimeMs` (or a parseable `mtime`). Both are handled. If the field differs, the filter shows nothing.
- Age uses modified time, not download time. A file you keep opening and saving counts as new.
- Subfolders are not scanned. A folder is trashed whole, based on its own modified time.

**Run it:** publish with `capabilities: {desktop: {}}`, open it, choose Install as app, then Allow on the full-access prompt. Each new published version asks for consent again.

**Skipped:** recursive folder sizes, scheduled auto-clean, Windows-specific handling (paths use `~/Downloads`, which the API expands). Add when you want them.
