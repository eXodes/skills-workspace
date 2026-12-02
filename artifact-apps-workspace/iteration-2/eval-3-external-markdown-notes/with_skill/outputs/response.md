Built `index.html`: a markdown notes artifact app (open, edit with live preview, save). It is not published, as instructed.

**Tier: Default, no manifest permissions. No `full-access`.**
- Your clients are outside your organization. Full access can only be allowed on an artifact the installer wrote (on personal plans, only the author), so for them the dialog has no Allow and `fs` would fail. Declaring it would break the app.
- Without full access, the app cannot read or write real paths. It cannot silently overwrite a file in place.

**How open and save work**
- **Open**: `<input type="file">` (button, Cmd/Ctrl+O) or drag and drop a `.md` file. The app gets a copy, not the path.
- **Edit**: plain textarea with a live preview. The preview escapes HTML before rendering, so a client's file cannot inject markup. Links accept only http(s) and mailto.
- **Save**: the `downloads` capability, `downloads.save({filename, data})` (button, Cmd/Ctrl+S). The client sees a confirm dialog, and the file lands in their Downloads folder under the original filename. If `downloads` is unavailable, it falls back to a browser download.
- Opening or creating a note over unsaved changes asks for a second click. `confirm()` opens nothing in an artifact.

**Desktop bits**
- "Install as app" shows only when `desktop.install.state()` is `"available"`. Modules are feature-detected (`desktop?.window`), not the object.
- Dock icon is drawn on a 256px canvas. `window.setOptions` runs once with constant options, so no reload loop.
- Every desktop call is caught. The page keeps working in a plain browser.

**What clients need to know**
- Save writes a copy to Downloads. It does not edit the original in place. A re-saved file may get a suffix like `(1)` if the name exists. Tell them to move it back over the original.
- Needs macOS or Windows, online and signed in to Claude (beta). No Linux, web or mobile install.
- Each new version you publish re-asks consent. Batch your edits.
- The preview renderer is deliberately small (headings, lists, code, quotes, bold, italic, links, rules). No tables or images. Say if you want a full parser.

**Alternative if in-place saving matters**: a local MCP server via the `mcp` capability returns `null` for outsiders, so it does not work for your clients. For true open and save-in-place, they need a PWA using the File System Access API, or Electron/Tauri. This skill covers artifact apps only.

File: `/Users/exodes/Projects/skills-workspace/artifact-apps-workspace/iteration-2/eval-3-external-markdown-notes/with_skill/outputs/index.html`
