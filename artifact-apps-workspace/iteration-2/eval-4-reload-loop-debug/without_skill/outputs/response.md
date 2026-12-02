# Reload loop + Windows shortcut errors

## Reload loop: random width in `setOptions`

`Number(localStorage.w) || 900 + Math.round(Math.random())` parses fine (`+` binds tighter than `||`). The problem is that `localStorage.w` is probably unset, so the width is 900 or 901 at random on every load.

I haven't run this, and I haven't checked the `desktop` API docs. Assuming `setOptions` re-applies window options by reloading the page when they change (typical for apps that rebuild the window), the loop looks like this:

1. Load picks 901 and calls `setOptions`, which triggers a reload.
2. The reload picks 900 (the options changed again) and reloads.
3. Repeat. It stops only when two loads happen to pick the same value.

Even if `setOptions` doesn't reload, a random value in startup code is wrong: it makes every launch non-deterministic.

**Fix**
- Remove `Math.random()`.
- Call `setOptions` only when the size differs from what was last applied (guard in `app-init.js`).
- Never derive options from a value that changes per load.

## Windows errors: `Control+Alt+K` at startup

- **Ctrl+Alt is AltGr** on many Windows keyboard layouts (German, French, Polish and others). Ctrl+Alt+letter types characters or is reserved, so registration fails or is swallowed.
- **Another app may already own it.** Registration can return `false` or throw, and you don't check.
- **Reload loop makes it worse.** Each reload registers again without unregistering, so you get duplicate-registration errors. On Windows the failure shows up first because the shortcut fails there.

**Fix**
- Use `CommandOrControl+Shift+K`, which works on both platforms.
- `unregister` before `register`.
- Check the return value and wrap in `try/catch` so a failed shortcut doesn't break startup.

Code is in `app-init.js`.

## Check
1. Apply the fix and launch. It should load once and not reload.
2. Check the console on Windows for the "taken by another app" warning.
3. If it still loops, log each load with `console.log(performance.now(), W)`. Verify whether `setOptions` is the thing triggering the reload.
