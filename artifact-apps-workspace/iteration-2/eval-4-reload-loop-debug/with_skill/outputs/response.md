# Reload loop and Windows shortcut errors

## 1. Reload loop: `setOptions` differs every load

```js
width: Number(localStorage.w) || 900 + Math.round(Math.random())
```

Two bugs here:

- `Math.random()` gives 900 or 901 per load. Options differ, so the window is rebuilt and the page reloads. It reloads, rolls again, and loops until two loads match.
- Precedence: `||` binds looser than `+`, so this is `Number(localStorage.w) || (900 + random)`. A saved `localStorage.w` makes the options change whenever `w` changes. If your code also writes `w` (for example on resize), that is a second loop.

Rule: call `window.setOptions` once per load with identical options. Never compute them from state, time or randomness.

Fix:

```js
await desktop.window.setOptions({ width: 900, height: 600 }).catch(report); // constant
const w = Number(localStorage.w);
if (w) desktop.window.place({ width: w }).catch(() => {}); // no reload
```

`place()` moves or resizes without a reload. It rejects `ECANCELED` if the window is hidden or minimized, so catch it. To check what is applied, compare with `getOptions().applied`. `applied: "next_open"` means the options were saved only.

## 2. Shortcut errors: three causes

Registering on load, with no declaration or click, is wrong in three ways.

1. **Permission not declared.** `globalShortcut.register` needs `shortcuts` in the manifest. Without it, the call is refused (`EPERM`) with no prompt. Add:
   ```html
   <script type="application/json" id="claude-artifacts-manifest">{"permissions": ["shortcuts"]}</script>
   ```
2. **Asked on load.** The app window is hidden during install, and asking then rejects `ENOTSUP`. On load, only read `permissions.state("shortcuts")`. Request from a button click.
3. **Uncaught.** Catch every call and show `error.message` (the code starts it). Say the hotkey is unavailable and keep the rest working.

Flow:
- `granted`: register on every load. Reload or close removes shortcuts.
- `prompt`: show an Enable button that calls `permissions.request(["shortcuts"])`, then registers.
- `denied`: show a button calling `permissions.manage()`.

## 3. Windows-specific

- I could not confirm from the skill docs that `Control+Alt+K` fails on Windows by itself. `Ctrl+Alt` is AltGr on many non-US layouts, so it may collide or never fire. That is from general knowledge, not the skill, so check the colleague's exact error code. I switched to `Control+Alt+Shift+K`, which avoids that collision.
- Check the colleague's error code first:
  - `EPERM` or `ENOTSUP` means causes 1 or 2 above.
  - `EAGAIN` means all 32 shared slots are used.
- Branch on `os.platform()` (`"win32"`) for any platform-specific behavior. This app has none, so no branch is needed.
- Consent covers one published version. After you publish the fix, every installer is asked again, and anyone who chose "Don't allow" needs `permissions.manage()`.

## Files

- `/Users/exodes/Projects/skills-workspace/artifact-apps-workspace/iteration-2/eval-4-reload-loop-debug/with_skill/outputs/app.html`: corrected page. It has the manifest, constant `setOptions`, `place()` for the saved width, and the permission-state flow for the hotkey.
