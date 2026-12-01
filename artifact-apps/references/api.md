# Desktop API

Every call returns a promise except the two `spawn()` calls and event subscriptions. Paths may start with `~/`; relative paths start at the home folder.

## Modules

| Module | Calls | Needs |
|---|---|---|
| `install` | `state()` is `"available"`, `"installed"` or `"unavailable"`; `request()` from a click resolves `"installed"`, `"cancelled"`, `"unavailable"` or `"failed"` | none |
| `permissions` | `state(name?)`, `request(names?)`, `manage()` | none |
| `window` | `setOptions`, `getOptions` (`{options, applied}`), `place`, `show`, `hide`, `getBounds`, `setBounds`, `print`, `setIgnoreMouseEvents`, `setVisibleOnAllWorkspaces` | none; `overlay` for float features |
| `Menu` | `setApplicationMenu(template)` (Mac only), `popup(template)` from a `contextmenu` listener after `preventDefault()` | none |
| `app.dock` | `setIcon(pngDataUrl)`, `setBadge(text)` (24 characters) | none |
| `tray` | `set({icon, iconIsTemplate, title, toolTip, menu, click})`, `remove()`; menu items take `href` | `menu-bar` to set |
| `globalShortcut` | `register(accelerator, callback)`, `unregister`, `unregisterAll` | `shortcuts` to register |
| `notification` | `show({body})` | `notifications` |
| `screen` | `getCursorScreenPoint`, `getAllDisplays` | `overlay` |
| `fs` | `readFile`, `writeFile`, `appendFile`, `readdir`, `stat`, `lstat`, `exists`, `mkdir`, `rename`, `copyFile`, `rm`, `rmdir`, `realpath` | `full-access` |
| `childProcess` | `exec(command, {cwd, env, timeout, input})` resolves `{stdout, stderr, code, signal, truncated}`; `spawn(command, args, {cwd, env, shell})` | `full-access` |
| `pty` | `spawn(file?, args, {cols, rows, cwd, env})` with `onData`, `onExit`, `onError`, `write`, `resize`, `kill` | `full-access` |
| `shell` | `openPath` (documents only, one per second), `showItemInFolder`, `trashItem` | `full-access` |
| `os` | `platform()`, `arch()`; `info()` and per-field getters | none / `full-access` |

`fs` is named after Node's `fs/promises` but differs: `readdir` always returns entries, and `isFile` / `isDirectory` are booleans, not methods.

## Window options

Electron `BrowserWindow` names plus `dragHeight`. One unknown option rejects the whole call with `EINVAL`. `transparent` needs `frame: false`; `alwaysOnTop` cannot combine with a hidden title bar. Mark drag areas in CSS with `app-region: drag` and `no-drag`. Use `place()` to move or resize without a reload.

## Errors

The code starts `error.message`, as `"CODE: detail"`. The list is not exhaustive.

| Code | Meaning |
|---|---|
| `EPERM` | Refused, undeclared, full access not allowed here, or called without the required click |
| `ENOTSUP` | Window cannot do it now, for example asking while hidden |
| `EAGAIN` | All 32 shared slots in use |
| `ENOSYS` | Turned off for this person or system |
| `EBUSY` | Same kind of call still running |
| `ECANCELED` | Window hidden or minimized (`place`), or person dismissed |
| `ESRCH` | Process already exited |
| `EINVAL` | Bad arguments |
| `ENOENT`, `EEXIST`, `EISDIR`, `EFBIG` | File-system errors, as in Node |

`childProcess.spawn` reports refusal as an `error` event, `pty.spawn` through `onError`.

## Shared slots

32 per artifact, held by each running process, terminal, registered shortcut, standing app menu, open popup and the tray item. Release what is no longer needed.

## Windows differences

- `os.platform()` is `"win32"`; `exec` and `spawn` with `shell: true` run in cmd.exe; plain `spawn` refuses `.cmd` and `.bat`.
- Any `kill` signal force-ends the process tree.
- No app menu bar or Dock tile; put commands in the page or `Menu.popup`. `setIcon` still sets the app icon.
- Tray draws no title; Claude adds Show App, Permissions and Exit to its menu.
- `titleBarStyle`, `vibrancy` and `visualEffectState` do nothing; only `frame: false` drops the title bar.
- Closing the window may quit the app or only hide it; count on neither.
- `pty` default shell is PowerShell.
