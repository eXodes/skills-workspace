I built **Downloads Sweep**, a small desktop app that lists files in Downloads older than 90 days and moves the ones you pick to the Trash. It is in `page.html`. I have not published it.

## How to use it

1. Publish the page, then open it in the Claude desktop app.
2. Choose **Install as app**. A normal browser tab cannot read your disk.
3. Click **Scan Downloads** and allow full access. Later launches scan on open.
4. Untick anything you want to keep, click **Move to Trash**, and confirm.
5. Empty the Trash when you are satisfied. Space is freed only then.

## What it does

- **List:** name, age and size, sorted by largest or oldest. The 90-day limit is adjustable. **Show** reveals a file in its folder.
- **Safe cleanup:** files go to the Trash, never permanent delete. A file that changed since the scan is left in place.

## Choices you might want changed

- **Age** counts from the newest of the created, modified and status-change times. Downloaded or unzipped files can carry years-old dates, so this avoids trashing something that just arrived. The catch is that renames, metadata changes or a restore onto a new Mac reset the clock. The app tells you how many old-dated files it held back for this reason.
- **Top-level files only.** Folders (including `.app` bundles), hidden files and shortcuts are skipped, so large unzipped folders stay.
- **All matches start ticked.** Unticked files are remembered only until you close the app.
- **No scheduled cleanup.** Nothing moves without your click.

## Publish settings

| Setting | Value |
|---|---|
| `capabilities` | `{"desktop": {}}` |
| Permission manifest (inside the page) | `{"permissions": ["full-access"]}` |
| `icon` | `folder` |
| `description` | Finds old files in your Downloads folder and moves the ones you pick to the Trash. |

**Full access** is broad: it lets an app run programs and change files anywhere on your computer. This page only lists Downloads, moves the files you confirm to the Trash, and reveals a file when you click **Show**. Keep the artifact private. Claude asks for permission again after each new published version.

## Testing

I checked the script's syntax and ran the filtering, sorting, selection and size formatting on made-up data. I did not run the app or touch any real files, so scanning, permissions and Trash still need a first run in the desktop app.
