# Downloads Cleaner

Built a single-file app: `index.html`. Not run in a browser, so untested.

## Use

1. Open `index.html` in Chrome or Edge (needs the File System Access API; Firefox and Safari lack it).
2. Click **Choose Downloads folder** and grant read/write access.
3. Files older than 90 days are listed, oldest first, with size and modified date. The day threshold is editable.
4. Untick anything you want to keep, then click **Delete N files (size)** and confirm.

## Behavior

- Age is the file's last-modified time.
- Scans top-level files only. Subfolders and app bundles are never touched.
- Deletion is permanent. Browsers cannot move files to the Trash, so the confirm dialog says so.
- After deleting, it rescans and reports the count deleted and any failures.

## Limits

- Browsers may refuse to let you pick Downloads directly (Chrome blocks some system folders). If so, pick a subfolder, or tell me and I'll make a Node or Electron version that has full access and can use the real Trash.
- Last-modified time is not download time. A file saved long ago but downloaded recently can show as old.
