# Markdown Notes

I built the app, but **it cannot save over your client's original file.** Saving creates a new copy that they confirm, normally in Downloads.

## Why

Writing to a real file path needs full access to the computer. That is usually refused to anyone outside your organization (on a personal plan, anyone but you). I built it without full access, so your clients get a working app with that one limit.

**If overwriting the original is essential, do not ship this version.** Use either:

- **A web app you host** using the File System Access API. It saves in place and needs no Claude account, but only works in Chromium browsers such as Chrome and Edge.
- **Tauri or Electron** for a true desktop app. You take on packaging, signing and updates.

## What it does

- Opens one or more `.md`, `.markdown` or `.txt` files with Open (Cmd/Ctrl+O) or drag and drop.
- Edits them as plain text. There is no formatted preview.
- Saves a copy with Save copy (Cmd/Ctrl+S). A `.markdown` file is saved as `.md`.
- Keeps UTF-8 byte order marks and Windows or Unix line endings. A file with mixed line endings is saved with Windows endings.
- Refuses files that are not UTF-8, so it never saves garbled text.
- Keeps open notes and unsaved edits on the device. This storage can be cleared, so it is not a backup.
- Asks for a second press before closing a note with unsaved changes.
- Sends note contents nowhere. The page makes no network requests with them.

## What your clients need

- The Claude desktop app on macOS or Windows (no Linux, web or mobile app install).
- To be signed in to Claude and online.
- Desktop apps allowed for their account and organization.

## Publishing

- **Capabilities:** `{"desktop": {}, "downloads": true}`
- **Desktop permissions:** none, so there is no manifest tag and no desktop permission prompt. Saving may still show a confirmation.
- **Icon:** `note`
- **Description:** "Open, edit and save copies of Markdown files."

## Send it to clients

1. Publish the page.
2. Share it by public link or invitation. Your organization's settings may restrict external sharing.
3. Ask clients to open it in Claude Desktop and choose **Install as app**.
4. Tell them that Save creates a copy.

## Testing

I checked that the script parses, that sample files round-trip byte for byte, and that two non-UTF-8 samples are rejected. I have not published, rendered or installed it. **Before sending it, test install, open and save with an account outside your organization.**

Page: `/Users/exodes/Projects/skills-workspace/artifact-apps-workspace/iteration-1/eval-3-external-markdown-notes/with_skill/outputs/page.html`
