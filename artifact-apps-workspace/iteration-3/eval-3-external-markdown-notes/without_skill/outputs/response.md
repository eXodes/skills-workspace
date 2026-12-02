# Markdown notes app for external clients

**File:** `notes.html` (single file, no dependencies, no build, no account)

## What you get
- **Open** a `.md` file, edit in a split pane with live preview, **Save** back to the same file, **Save as** for a new one.
- Cmd/Ctrl+S and Cmd/Ctrl+O shortcuts, unsaved-changes marker, warning before closing with unsaved edits.
- Preview escapes HTML first, so a hostile `.md` file cannot run script.

## How clients use it
1. Send them `notes.html`.
2. They double-click it. It opens in their browser and works offline.
3. In Chrome, Edge or Brave, Open/Save write directly to the file on disk (File System Access API). In Firefox and Safari, Open works, and Save as downloads a copy (those browsers cannot write in place).
4. Optional: in Chrome/Edge, "Install"/"Create shortcut > Open as window" gives a dock/taskbar entry that feels like an app.

## Why not a "real" desktop app
- A signed Electron/Tauri build is the true native route, but you must build per-OS, code-sign and notarize (Apple Developer ID, Windows cert) or clients get "unidentified developer" warnings. That is heavy for a notes editor.
- Anything tied to your company's Claude account or workspace would not work for outside clients, so I kept this independent of any platform.

## Limits (lazy version)
- Markdown renderer is minimal: headings, bold, italic, inline and fenced code, links, quotes, lists, rules. No tables or nested lists. Swap in `marked` if needed.
- One file at a time, no folder browser or tabs.

Need a packaged Electron build or a folder sidebar? Say so.
