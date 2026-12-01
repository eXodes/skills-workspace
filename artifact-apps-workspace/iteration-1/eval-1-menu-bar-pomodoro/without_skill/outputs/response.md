I built this as a small **Electron app**, not a Claude artifact. An artifact is a web page, so it cannot sit in your menu bar or Windows tray, or keep running once the page is closed.

**Nothing was published, there is no `page.html`, and there are no capabilities to declare.**

## What you get

Source is in `/Users/exodes/Projects/skills-workspace/artifact-apps-workspace/iteration-1/eval-1-menu-bar-pomodoro/without_skill/outputs/pomodoro/` (`main.js`, `timer.js`, `package.json`).

- **Cycle:** 25 min focus, 5 min break, 15 min break after every 4th focus session
- **Menu:** Start/Pause, Reset, Skip, Open at login, Quit
- **Session end:** a notification appears. Click it to start the next session, or use the menu
- **Sleep:** if a session ends while the computer is asleep, it finishes on wake

| | macOS | Windows |
|---|---|---|
| Lives in | Menu bar | System tray |
| Time left | Shown next to the icon | Hover over the icon |
| Open menu | Click | Left or right click |

## Run and build

Needs Node 22.12 or later.

```bash
cd pomodoro
npm install
npm test            # timer logic check
npm start           # run it (first run downloads Electron)
npm run dist:mac    # dist/Pomodoro-1.0.0-universal-mac.zip (about 210 MB)
npm run dist:win    # dist/Pomodoro Setup 1.0.0.exe (about 116 MB)
```

Send Windows teammates the `.exe`. Notifications are most reliable from the installed app.

## What I checked

- **Passed:** the timer logic check, both builds (run on an Apple Silicon Mac), macOS signature verification, and the packaged Mac app staying up for 6 seconds with no logged errors.
- **Not tested:** notifications on either OS, clicking through the menu, and anything on a real Windows machine.

## Before you share it

- **Mac notifications are the main risk.** Electron [requires a signed app](https://www.electronjs.org/docs/latest/tutorial/notifications) for them. The build uses a free ad-hoc signature, and I have not confirmed that macOS accepts it for notifications. Test first: set `focus: 0.1` in `timer.js`, rebuild, open the app, press Start, and allow notifications. If nothing appears, sign with an Apple Developer ID.
- **`npm start` on Mac** runs the stock Electron app, so judge notifications from the packaged build.
- **Windows warning:** the installer is unsigned. Teammates will likely see SmartScreen and need "More info", then "Run anyway".
- **Mac teammates** will likely need System Settings, Privacy & Security, "Open Anyway".
- **Windows tray:** the icon may start in the hidden overflow area. Drag it onto the taskbar. Do Not Disturb also hides notifications.
- **Placeholders:** `com.example.pomodoro` appears in `package.json` and `main.js`. If you change it, change both. The app also uses the default Electron app icon.
- **Not saved:** quitting resets the timer and session count.

**Size trade-off:** Tauri would produce a much smaller download, but needs a Rust toolchain. Electron keeps this to plain JavaScript. If you want custom durations in the menu, that is a small next step.
