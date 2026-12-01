I built your Pomodoro timer as a Claude artifact app: [page.html](page.html). It is **not published yet**.

## What it does

- **Timer:** 25 minute focus, 5 minute short break, 15 minute long break after every fourth focus session. Lengths are editable (1 to 99 minutes).
- **Mac menu bar:** icon with a live `mm:ss` countdown.
- **Windows system tray:** Windows can't show text there, so the minutes left are drawn into the icon.
- **Tray menu:** Start or Pause, Skip, Reset, Show timer.
- **Session end:** native notification, plus a chime if you have clicked in the window since it loaded. The next phase waits for you to press Start.

## Publish settings

| Setting | Value |
|---|---|
| Capabilities | `{"desktop": {}}` |
| Manifest permissions (already in the page) | `["menu-bar", "notifications"]` |
| Icon | `timer` |
| Description | Pomodoro timer for the Mac menu bar and Windows tray, with session-end notifications. |

I used app permissions only, **no full access**, so sharing does not depend on teammates being allowed full access.

## Install (you and each teammate)

1. Publish the page, then share it with your teammates.
2. Open it in the Claude desktop app and choose **Install as app** (title menu, or under Share).
3. In the app, click **Turn on menu bar timer and notifications** (on Windows it says "tray timer") and allow both.
4. If notifications don't appear, check the system notification settings and Focus or Do Not Disturb.

On Windows, the icon may start in the hidden-icons overflow. Drag it onto the taskbar.

## Limits to tell your team

- **Platforms:** macOS and Windows only (beta). It needs the Claude desktop app, a sign-in and a connection.
- **Keep it running:** use **Hide window** rather than closing. On Windows, closing may quit the app, which removes the tray icon and stops notifications.
- **Not menu-bar-only:** it is a normal app with a window that also has a tray item. It does not start at login.
- **After a quit:** a running timer is restored from local storage on reopen. If it ended meanwhile, you are told then.
- **Sleep:** the app can't wake the computer, so a session that ends during sleep is reported after wake.
- **Updates:** every new published version asks for both permissions again.
- **Per person:** each teammate has their own timer and settings. Nothing syncs.

If any of these is a dealbreaker (offline use, start at login, tray-only), Tauri or Electron is the better fit.

## Testing

- **Passed:** a simulated run with a stubbed desktop API, as both Mac and Windows: session end, one notification, move to break, tray title, tray menu Start. A headless Chrome screenshot of the idle screen looked right.
- **Not tested:** the real installed app on either OS. After publishing, try a 1 minute session with the window hidden on one Mac and one Windows machine. Check the notification's timing, the tray icon's legibility, and that the Mac menu stays usable while the countdown updates.
