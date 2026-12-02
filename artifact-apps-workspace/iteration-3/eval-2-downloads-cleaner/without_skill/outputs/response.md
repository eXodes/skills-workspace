# Downloads Cleaner

Saved as `downloads-cleaner.mjs`. It is one file with no dependencies. It needs Node 18 or newer.

```
node downloads-cleaner.mjs
```

It opens http://127.0.0.1:4783 in your browser.

## What it does
- Scans `~/Downloads` for top-level files and folders whose modified date is more than 90 days ago. Hidden files are skipped.
- Lists them oldest first, with date and size. Everything is pre-checked, and you can untick items or use Select all.
- "Move selected to Trash" asks for confirmation. It then moves the items to `~/.Trash`, so you can recover them. It never permanently deletes anything.

## Notes
- It listens on localhost only and rejects requests with the wrong Host header.
- Filenames are passed through `basename()`, so a request cannot reach outside Downloads.
- The Trash path is macOS-specific. On Linux, change `TRASH` to `~/.local/share/Trash/files`.
- Folder sizes show as the directory entry size, not the total of their contents.
- To change the age cutoff, edit `DAYS` at the top of the file.
- If macOS blocks access to Downloads, grant your terminal Full Disk Access or Files and Folders permission.
- I only syntax-checked the script (`node --check`). I did not run it against a real Downloads folder.
