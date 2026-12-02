# Pomodoro menu bar app

Code: `pomodoro.html` (same folder). Publish it as an artifact with `capabilities: {desktop: {}}`, then click **Install as app** in the Claude desktop app.

## Tier picked: app permissions, not full access

The manifest asks for `menu-bar` and `notifications` only:

```html
<script type="application/json" id="claude-artifacts-manifest">
{"permissions": ["menu-bar", "notifications"]}
</script>
```

**Why this matters for your teammates:** `full-access` can only be granted on artifacts the installer wrote (personal plans: author only; Team/Enterprise: same org, with admin opt-in). A timer needs no files or commands, so it avoids full access. Anyone can install it, with two normal permission prompts.

## Behavior

- **25 min focus, 5 min break.** Start, Pause, Reset and Skip buttons. It auto-switches mode when a session ends.
- **Notification when a session ends** (`notification.show`, plain text).
- **Menu bar (Mac):** the tray item shows the countdown as its title.
- **Tray (Windows):** Windows draws no tray title, so the icon is drawn on a canvas with the minutes left, and the tooltip shows `mm:ss`. Clicking the tray item shows the window.
- **Accurate timing:** it stores an end timestamp and recomputes from `Date.now()`, so a throttled hidden window does not drift.

## Skill rules applied

- Permissions are requested from a button click, never on load (the window is hidden during install and the request would reject `ENOTSUP`). On load it only reads `permissions.state()`.
- If a permission is `denied`, the button changes to "Open permissions" and calls `permissions.manage()`.
- The tray item is re-created on every load when granted, since reload removes it.
- `window.setOptions` is called once with constant options (a changing value would reload the page in a loop).
- It feature-detects `desktop?.window`, not `if (desktop)`. In a browser it shows an Install button only when `install.state()` is `"available"`, and the timer still works.
- The dock/app icon is a canvas PNG set on load. The title is `Pomodoro`.
- Every call is caught, and the status line says which feature is unavailable.
- `os.platform()` branches the tray rendering (`win32` vs Mac).

## Caveats

- Every new published version re-asks for permissions. Batch your edits.
- Closing the window on Windows may quit the app or only hide it. Don't rely on either. If it quits, the timer stops.
- Desktop artifact apps are in beta, macOS and Windows only, and need the user online and signed in.
- Timer state is not persisted across reloads.

## Reference files read

- `SKILL.md`
- `references/api.md`
- `references/permissions.md`

(Not read: `without-full-access.md`, since full access was never needed. `gotchas.md`, since nothing was being debugged.)
