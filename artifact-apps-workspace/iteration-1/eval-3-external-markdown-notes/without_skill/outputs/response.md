# Markdown Notes

**Send your clients `markdown-notes.html`, not an artifact link.** An artifact installed as a desktop app cannot give people outside your company direct access to their files. The full file access it would need is normally refused for outsiders (the exception is content written only by an owner Anthropic has approved).

## What you have

| File | Use |
|---|---|
| `markdown-notes.html` | Send this to clients. One file, libraries built in, works offline. |
| `page.html` | Artifact version of the same app. Not published. |

Both open `.md` files (button or drag and drop), show a live preview, keep the file's line endings and byte order mark (mixed endings become the most common one), warn before discarding edits, and restore unsaved text after a reload. Only UTF-8 files open.

## How saving behaves

| Where the client runs it | Save does |
|---|---|
| `markdown-notes.html` in Chrome or Edge | Writes back to the original file. A new file asks for a location first. The browser may ask the client to allow editing. |
| `markdown-notes.html` in Firefox or Safari | Downloads an updated copy. The client replaces the original. |
| Artifact link, or the artifact installed as an app | Offers a copy to download. It does not overwrite the original. |

## It is not a native desktop app

- It runs in the browser. There is no installer and no app icon.
- Double-clicking a `.md` file will not open it here.
- Remote and relative images do not show in the standalone preview. This stops a note from contacting outside servers.
- Some mail filters block HTML attachments. Zip it or share a download link.

If clients need a real installed app with `.md` file association, the next step is a small Tauri wrapper around this page. That also means code signing and notarization (Apple developer account, Windows certificate). Say if you want it.

## If you publish the artifact anyway

- **Capabilities:** `{"downloads": true, "desktop": {}}`
- **Desktop permissions:** none, so no `full-access` manifest
- **Icon:** `note`
- **Description:** "Open, edit and save a copy of your Markdown files."
- Clients need your sharing settings to allow outside access. "Install as app" needs a signed-in client using the Claude desktop app with desktop apps enabled.

## Testing

- **Passed:** byte-for-byte round trip of line endings and byte order mark, rejection of a non-UTF-8 file, and download filename rules.
- **Passed in headless Chrome:** preview, script sanitizing, the discard prompt and the save flow (with the system save dialog simulated).
- **Not tested:** real system file dialogs, writing to an original file, Edge, Firefox, Safari, Windows, and the published artifact or its installed app.

**Before sending:** open `markdown-notes.html` in Chrome, open a test `.md`, edit, save, and check the file on disk. Repeat on Windows if your clients use it.
