# Markdown notes desktop app

Built as a small Electron app. Not run or tested here (files written only).

## Files

- `package.json`: scripts, electron-builder config, `.md` file association
- `main.js`: window, File menu (Open, Save, Save As), native dialogs, file I/O
- `preload.js`: narrow `contextBridge` API (`save`, `saveAs`, `on`)
- `index.html`: editor on the left, live preview on the right

## Run

```bash
npm install
npm start            # dev
npm run dist         # builds installers into dist/ (mac + win)
```

## Sending to clients

- Send the installer from `dist/` (`.dmg` / `.exe`). Clients need nothing installed.
- Unsigned builds trigger Gatekeeper (macOS) and SmartScreen (Windows) warnings. For external clients, sign and notarize (Apple Developer ID, Windows code-signing cert). Otherwise expect support emails.
- Double-clicking a `.md` file opens it in the app after install (file association).

## Security

- `contextIsolation` and `sandbox` on, strict CSP, no remote content, and no node access in the renderer.
- Preview HTML-escapes all input before formatting, so a hostile `.md` cannot run script.

## Skipped

- Preview renderer is a small subset (headings, bold, italic, code, lists, quotes, links). Swap in `marked` + `DOMPurify` for full CommonMark and tables.
- No multi-tab, folder sidebar, autosave, or unsaved-changes prompt on quit (only a `beforeunload` guard).
- No auto-update. Add `electron-updater` if you will ship fixes to clients.
