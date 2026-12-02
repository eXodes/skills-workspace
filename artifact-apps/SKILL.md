---
name: artifact-apps
description: >
  Build Claude artifacts that install as desktop apps ("Install as app", the
  `desktop` capability). Use whenever the user wants a desktop app, Mac or
  Windows app, menu bar or system tray tool, floating widget or overlay, global
  hotkey, native notification, or an artifact that reads local files or runs
  commands on their computer, even if they never say "artifact app". Also use
  to debug an installed artifact app (reload loop, EPERM, ENOTSUP, missing tray
  icon, permission prompts) or to decide whether an artifact app fits versus
  Electron, Tauri, PWA or native. Does NOT handle ordinary artifact pages,
  database/AI/connector runtime features, visual design, or writing
  Electron/Tauri/native/browser-extension code.
---

# Claude Artifact Apps

An artifact app is a published HTML artifact the person installs from the Claude desktop app. It gets its own window and icon, and the page reaches the OS through `await claude.use("desktop")`. Beta: macOS and Windows only, online and signed in. No Linux, web or mobile.

If the platform ships type definitions for this capability (`desktop.d.ts`, via the `artifact-capabilities` skill), read them first: they are authoritative over this skill for signatures. This skill adds the decisions and traps.

## Pick the lowest tier

Do not ask which tier the user wants. Start at the lowest one that does the job and say which you picked.

| Tier | Manifest permissions | Gives |
|---|---|---|
| Default | none | install, window options and placement, menus, Dock icon and badge, `os.platform()` / `os.arch()` |
| App permissions | `notifications`, `shortcuts`, `overlay`, `menu-bar` | each asked separately |
| Full access | `full-access` | `fs`, `childProcess`, `pty`, `shell`, `os.info()` |

Use `full-access` only when the app must touch real paths or run programs without a file picker. A file the person picks needs only `<input type="file">`. Full access is allowed only on an artifact the installer wrote: on personal plans (Free, Pro, Max, Ultra) only the author, on Team and Enterprise anyone in the author's organization once an admin turns full access on. If anyone else will install the app, build without it and say so before building. See `references/without-full-access.md`.

Consent lasts for one published version: every new version asks again. "Don't allow" sticks across all versions.

## Build workflow

1. **Declare** `capabilities: {desktop: {}}` when publishing.
2. **List exactly the permissions called** in the page. An undeclared one is refused without a prompt; an extra one is a needless prompt.
   ```html
   <script type="application/json" id="claude-artifacts-manifest">{"permissions": ["menu-bar"]}</script>
   ```
3. **Feature-detect the module** (`desktop?.window`, `desktop?.fs`), never `if (desktop)`. In a browser the object exists and holds only `install`.
4. **Keep the web page useful.** Show an Install button only when `desktop?.install.state()` resolves `"available"`, and call `install.request()` from the click.
5. **Set the icon on load:** draw a 256px canvas, pass the PNG data URL (under 256 KB) to `app.dock.setIcon`. The app name is the `<title>`, cut at 50 characters.
6. **Call `window.setOptions` once per load with identical options.** Different options rebuild the window and reload the page, so options computed from state or time loop forever. `applied: "next_open"` means saved only; retry later.
7. **Ask for permission from a click.** The app window is hidden during install and asking then rejects `ENOTSUP`. On load, only read `permissions.state(name)`. If `"denied"`, offer a button calling `permissions.manage()`.
8. **Re-create tray items and shortcuts on every load** when already granted. Reload or close removes them, along with child processes.
9. **Catch every call** and read the code at the start of `error.message`. Say which feature is unavailable; keep the rest working.

## Safety and platform rules

- Delete the person's files with `shell.trashItem`, not `fs.rm`, which is permanent. If trashing fails, report it instead of falling back.
- Nothing outside the page asks before a full-access app deletes or runs something. When the page itself decides to delete, overwrite or run a destructive command, show what will happen and wait for a button press. `confirm()` opens nothing in an artifact. An action the person triggered by name needs no second question.
- `writeFile`, `rename` and `copyFile` replace silently: check `fs.exists` first.
- Branch on `os.platform()` before commands and paths. On `"win32"`, `exec` runs in cmd.exe, there is no app menu bar or Dock tile, and the tray shows no title, so always give `tray.set` an `icon`.
- Load no CDN scripts in a full-access app: remote code can change without a new permission prompt.
- Batch edits to an app people rely on: each publish re-asks.

## Starter

```html
<title>Pulse Monitor</title>
<script type="application/json" id="claude-artifacts-manifest">
{"permissions": ["menu-bar"]}
</script>
<button id="install" hidden>Install as app</button>
<button id="enable" hidden>Show in menu bar</button>
<p id="status"></p>
<script type="module">
const $ = (id) => document.getElementById(id);
const report = (e) => ($("status").textContent = `Unavailable: ${e.message}`);
const icon = (size) => {
  const c = Object.assign(document.createElement("canvas"), { width: size, height: size });
  const g = c.getContext("2d");
  g.arc(size / 2, size / 2, size * 0.4, 0, 2 * Math.PI); // black on transparent suits the tray
  g.fill();
  return c.toDataURL("image/png");
};

const desktop = await claude.use("desktop");

if (!desktop?.window) {
  if ((await desktop?.install.state()) === "available") {
    $("install").hidden = false;
    $("install").onclick = () => desktop.install.request().catch(report);
  }
} else {
  desktop.app.dock.setIcon(icon(256)).catch(report);
  await desktop.window.setOptions({ width: 900, height: 600 }).catch(report); // constant: changes reload the page

  const showTray = () =>
    desktop.tray.set({ icon: icon(36), title: "Pulse", click: () => desktop.window.show() }).catch(report);

  const state = await desktop.permissions.state("menu-bar");
  if (state === "granted") showTray();
  else if (state === "prompt") {
    $("enable").hidden = false;
    $("enable").onclick = async () => {
      const s = await desktop.permissions.request(["menu-bar"]).catch(report);
      if (s?.["menu-bar"] === "granted") { $("enable").hidden = true; showTray(); }
    };
  } else if (state === "denied") {
    $("enable").textContent = "Open permissions";
    $("enable").hidden = false;
    $("enable").onclick = () => desktop.permissions.manage().catch(report);
  }
}
</script>
```

## References

Read only what the task needs.

| File | What's in it | When to read it |
|---|---|---|
| `references/permissions.md` | Permission table and limits, states, web permissions, refused web APIs | Declaring permissions, handling denial, using camera, mic, location or clipboard |
| `references/api.md` | Every module and call, error codes, slot limit, Windows differences | Writing desktop API code |
| `references/without-full-access.md` | Substitutes for full-access calls | Someone other than the author installs it, or full access refused |
| `references/gotchas.md` | Traps, comparison with PWA/Electron/native, example apps | Debugging, or deciding if an artifact app fits |

## Outside this scope

Database, AI calls, connectors and other runtime capabilities: use the `artifact-capabilities` skill. Visual design: `artifact-design`. If neither is available, or the task is Electron, Tauri or native code, still help from general knowledge and note that this skill covers artifact apps only.
