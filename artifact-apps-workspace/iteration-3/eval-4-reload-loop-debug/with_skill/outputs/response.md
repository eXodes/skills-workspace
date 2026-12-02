# Two separate bugs

## 1. Reload loop: `setOptions` options change on every load

```js
width: Number(localStorage.w) || 900 + Math.round(Math.random())
```

Different options make the app rebuild the window and reload the page. After the reload the code runs again and computes new options, so it loops forever. Three things feed it:

- `Math.random()` gives a different width on nearly every load. This is the main cause.
- `localStorage.w` changes between loads whenever something writes it, for example a resize handler.
- Operator precedence: this parses as `Number(localStorage.w) || (900 + random)`, not `(Number(localStorage.w) || 900) + random`. Either way the value is not constant.

Rule: call `window.setOptions` once per load with identical options. Never compute them from state, time or randomness.

Fix: constant options, and restore the saved size with `place()`, which moves or resizes without a reload.

```js
await desktop.window.setOptions({ width: 900, height: 600 }).catch(report); // constant

const w = Number(localStorage.w);
if (w) desktop.window.place({ width: w }).catch(() => {}); // ECANCELED if hidden or minimized; ignore
```

(Check `place`'s exact argument shape in `desktop.d.ts` if available.)

If `setOptions` still looks like it loops, compare `getOptions().applied`. `"next_open"` means the options were only saved, so retry later and do not re-call in a loop.

## 2. Hotkey errors for the Windows colleague

`globalShortcut.register('Control+Alt+K', toggle)` has four problems:

1. **Windows limits accelerators.** Only Ctrl+Shift or Alt+Shift combinations are allowed. `Control+Alt+K` is rejected on Windows. Mac accepts it.
2. **Missing permission.** `register` needs `"shortcuts"` in the manifest. An undeclared permission is refused without a prompt (`EPERM`).
3. **Registering at launch before consent.** The window is hidden during install. Asking for a permission then rejects `ENOTSUP`. On load, only read `permissions.state("shortcuts")`. Ask from a click.
4. **No catch.** One rejection breaks the rest of startup.

Fix:

```html
<script type="application/json" id="claude-artifacts-manifest">{"permissions": ["shortcuts"]}</script>
```

```js
const accel = (await desktop.os.platform()) === "win32" ? "Control+Shift+K" : "Control+Alt+K";
const register = () => desktop.globalShortcut.register(accel, toggle).catch(report);

const s = await desktop.permissions.state("shortcuts");
if (s === "granted") register();                 // re-register on every load; reload removes it
else if (s === "prompt") {
  enable.hidden = false;                         // button
  enable.onclick = async () => {
    const r = await desktop.permissions.request(["shortcuts"]).catch(report);
    if (r?.shortcuts === "granted") { enable.hidden = true; register(); }
  };
} else if (s === "denied") {
  enable.textContent = "Open permissions";
  enable.hidden = false;
  enable.onclick = () => desktop.permissions.manage().catch(report);
}
```

Shortcuts do not survive reload or window close, so register on every load. Each registered shortcut uses one of the 32 shared slots (`EAGAIN` when full). Consent lasts one published version, so the next publish asks again.

## Checklist
- Constant `setOptions`, restore size with `place()`.
- Declare `shortcuts`.
- Windows accelerator: Ctrl+Shift or Alt+Shift.
- Permission requested from a click, state only read on load.
- `.catch(report)` on every call, reading the code at the start of `error.message`.

---
References read: `SKILL.md`, `references/gotchas.md`, `references/api.md`, `references/permissions.md`.
