I built **Downloads Cleaner** as an artifact app. I have not published or run it, and it has not touched any of your files. I only checked the script syntax and the age and size logic.

## What it does

- Scans `~/Downloads` and lists files unchanged for more than 90 days, largest first.
- Checks every listed file by default. Uncheck anything you want to keep, or use **Show** to find it in Finder or Explorer.
- Moves the checked files to the Trash (Recycle Bin on Windows) after you confirm. It never deletes permanently.
- Rechecks each file just before moving it, and skips any that changed after the scan.
- Lists any file it could not move and leaves it in place.

## Rules to know

- **Age** uses the newest of the modified, created and metadata-changed times. A fresh download or unzip that carries an old modified date is not flagged. Some old files may stay hidden if something touched them recently. Last opened time is not considered.
- **Top level only.** Subfolders are counted but not scanned, so project or unzipped folders stay intact. Hidden files are ignored.
- **Disk space** is freed only when you empty the Trash.
- **Manual cleanup only.** It scans when opened and on **Scan again**, with no schedule.

## Publish settings

| Setting | Value |
|---|---|
| Tier | Full access, needed to read the folder and move files without a file picker |
| `capabilities` | `{"desktop": {}}` |
| Manifest (already in the page) | `{"permissions": ["full-access"]}` |
| `icon` | `broom` |
| Sharing | Keep it private |

## Install (after publishing)

1. Open the artifact in the Claude desktop app.
2. Open its title menu and choose **Install as app**.
3. In the app, click **Allow access and scan**, then approve the warning. If macOS also asks for access to Downloads, allow it.

## Limits

- The app is in beta, runs on macOS and Windows only, and needs you to be online and signed in.
- Each new published version asks for access again.
- Choosing "Don't allow" persists across versions. The app then shows **Open permissions** so you can change it.

File: `page.html`, next to this reply.

Say if you want subfolders included, a different age limit, or a menu bar reminder.
