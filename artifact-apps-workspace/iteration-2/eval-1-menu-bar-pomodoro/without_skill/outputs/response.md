Built a menu bar / system tray pomodoro app with Electron. One codebase runs on macOS and Windows.

## Run

```bash
npm install
npm start
```

## Package for teammates

```bash
npm run dist   # .dmg for mac, NSIS installer for Windows
```

Build the Windows installer on Windows (or CI). Cross-building from macOS needs Wine.

## Behavior

- Tray icon: red during focus, green during break.
- macOS: remaining time shows in the menu bar next to the icon.
- Windows: no tray text exists, so time is in the tooltip. Hover to see it.
- Left click opens a popup with a progress ring, Start/Pause, Skip, Reset, Quit. It hides when it loses focus.
- Right click opens a menu with Start/Pause, Reset, Quit.
- 25 min focus, then 5 min break, repeating. A native notification fires at the end of each phase.
- No Dock icon on macOS. No taskbar entry on Windows.

## Files

- `main.js`: tray, timer, notifications, popup positioning
- `preload.js`: small IPC bridge (context isolation on)
- `index.html`: popup UI
- `package.json`: scripts and electron-builder config

## Caveats

- Durations are constants at the top of `main.js` (`DURATIONS`). There is no settings UI.
- State is not persisted. Quitting resets the timer and session count.
- Windows notifications need `setAppUserModelId`, which is set. In `npm start` dev mode, toasts can still be flaky until the app is installed.
- Unsigned builds trigger Gatekeeper on macOS and SmartScreen on Windows. Teammates must approve manually unless you sign.
- Not run or tested here. I wrote the code without launching it.
