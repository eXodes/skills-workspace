# Permissions

## Desktop permissions

Listed in the manifest tag, asked on first use.

| Manifest name | Dialog shows | Unlocks | Limits |
|---|---|---|---|
| (none needed) | Nothing | `install`, `permissions`, `window.setOptions/place/show/hide/print`, `Menu`, `app.dock`, `os.platform()`, `os.arch()`, `globalShortcut.unregister`, `tray.remove` | A page with no manifest still installs and gets all of these |
| `notifications` | Notifications | `notification.show({body})` | Plain text, 300 characters max |
| `shortcuts` | Keyboard shortcuts | `globalShortcut.register` | Two or more modifiers plus a key. Windows: Ctrl+Shift or Alt+Shift only. No Escape, Command+Q or VoiceOver chords |
| `overlay` | Float over other windows | `frame: false`, `transparent`, `alwaysOnTop`, `setIgnoreMouseEvents`, `setVisibleOnAllWorkspaces`, `screen` | Also reads the cursor position. Window styles come off when a new version loads. On Windows the float options reject `ENOTSUP` until installed |
| `menu-bar` | Menu bar item (Mac), system tray icon (Windows) | `tray.set` | Needs `icon` or `title`; Windows draws no title. Gone on reload |
| `full-access` | Full access to this computer | `fs`, `childProcess`, `pty`, `shell`, `os.info()` and its per-field getters | Warns before Allow. Usually grants the other four without a dialog, but check each state |

Full access can be allowed only when everyone who wrote the artifact is inside the installer's organization:

- **Free, Pro, Max, Ultra:** "outside your organization" means any user other than you, so only the author.
- **Team:** off until an admin enables it; then artifacts written within the org.
- **Enterprise:** the whole feature is off until an owner turns it on (Organization settings > Artifacts).
- **Never:** author can't be confirmed, or Claude for Teachers / K-12 organizations.
- **Exception:** an artifact written only by an Anthropic-approved owner.

Otherwise the dialog has no Allow and the state reads `"unavailable"`.

## States

`desktop.permissions.state(name)` returns one string; `state()` and `request(names?)` return a map of all five.

| State | Meaning | Do |
|---|---|---|
| `"granted"` | Allowed for this version | Use the feature, re-creating tray and shortcuts |
| `"prompt"` | Not asked, or allowed only on another version | Offer a button |
| `"denied"` | Refused; kept for every version, calls reject `EPERM` | Offer a button calling `permissions.manage()` |
| `"unavailable"` | Not declared, turned off, full access refused, or still signing in | Hide the feature; check again later if signing in |

`manage()` needs a click or key press just before it. These five names exist only on `desktop.permissions`; the generic `claude.use("permissions")` answers `"unavailable"` for them.

## Web permissions

Declare as for any artifact; the app window grants them.

| Name | API | Limits |
|---|---|---|
| `camera` | `getUserMedia({video})` | Not in a transparent window. Page reloads when shown again after `window.hide()` |
| `microphone` | `getUserMedia({audio})` | Same as camera |
| `geolocation` | `navigator.geolocation` | macOS only, otherwise same as camera |

Free to use: `navigator.clipboard.writeText()` after a click, the `paste` event, Web Audio, `window.screen`, ordinary http(s) links.

Refused: `navigator.clipboard.readText()` (use the `paste` event), wake locks, idle detection.
