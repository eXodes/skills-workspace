Built a single-file artifact app: `index.html`. It is a Pomodoro timer with a menu bar item (Mac) or system tray icon (Windows) and a notification when a session ends.

## Tier picked: app permissions, not full access

- Manifest: `{"permissions": ["menu-bar", "notifications"]}`. These are the only two permissions the code calls.
- No `full-access`. The app never touches files or runs commands. Full access works only for the artifact's author on personal plans, so your Windows teammates could not install it with it.
- Because it needs no full access, teammates can install it, and each one approves the two prompts for themselves.

## How it behaves

- 25 minute focus, then 5 minute break, switching automatically. Start, Pause and Reset are in the window and in the tray menu.
- **Mac:** the tray shows the remaining time as its title.
- **Windows:** the tray draws no title, so the icon itself shows the remaining minutes as a number. The code branches on `os.platform()` for this.
- The timer counts down to a wall-clock end time, not by counting ticks. That keeps it accurate if the window is hidden and its timers are throttled.
- Window options are set once with constant values, so the page does not reload in a loop.
- Opened in a plain browser, the timer still works. An Install button shows only when `install.state()` is `"available"`.
- Every desktop call is caught. If one fails, the status line names the feature that is unavailable and the rest keeps working.

## Things to know

- Press "Enable menu bar and notifications" once. Permissions can only be requested from a click, so the app does not ask on its own at install.
- Consent lasts for one published version. Every republish asks again, so batch your edits.
- The tray item goes away on reload or close. The app re-creates it on every load when already granted.
- Closing the window on Windows may quit the app or only hide it. Don't rely on either, so keep the window open or minimized.
- Tray menu items use `{label, click}`. The API reference only says they take `href`, so check that the menu renders on your machine. If it doesn't, clicking the tray icon still shows the window.
- Not tested in a real install. I only wrote the files.

## Files

- `/Users/exodes/Projects/skills-workspace/artifact-apps-workspace/iteration-2/eval-1-menu-bar-pomodoro/with_skill/outputs/index.html`

Publish it with `capabilities: {desktop: {}}`, then choose "Install as app".
