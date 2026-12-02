# Pomodoro menu bar / tray app (Electron, macOS + Windows)

Electron app: tray icon, click opens a small popup with the timer. Native notification when a session ends. Same code runs on macOS (menu bar, shows the countdown next to the icon) and Windows (system tray).

## Files

- `package.json` — scripts and electron-builder config (dmg for Mac, NSIS installer for Windows)
- `main.js` — tray, popup window, timer loop, notifications
- `preload.js` — safe IPC bridge (context isolation on)
- `index.html` — popup UI (start/pause, reset, quit)

## Run it

```bash
npm install
npm start
```

## Build installers

```bash
npm run dist
```

Build the `.exe` on Windows (or in CI) for best results. Cross-building from a Mac needs Wine. A GitHub Actions matrix with `macos-latest` and `windows-latest` is the easy route for sharing with teammates.

## Behaviour

- 25 min focus, then a 5 min break. The timer switches mode automatically and waits for you to press Start.
- Notification at the end of each session ("Focus session complete" / "Break over").
- macOS: remaining time shows in the menu bar while running; Dock icon hidden.
- Windows: hover the tray icon for time remaining. The icon may sit under the `^` overflow arrow until pinned.
- Click outside the popup to dismiss it. The timer keeps running.

## Notes and limits

- Durations are constants at the top of `main.js`. No settings UI yet.
- The unsigned build triggers Gatekeeper on Mac (right-click, Open) and SmartScreen on Windows. Code signing needed for smooth distribution.
- Windows notifications need the app user model ID (already set in `main.js`). Focus Assist or Do Not Disturb will suppress them.
- Electron apps are heavy (~100 MB+). If size matters, Tauri is the lighter alternative.
