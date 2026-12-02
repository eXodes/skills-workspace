# Without full access

Nothing bypasses the full-access check. These substitutes cover part of the job, each with its own consent.

| Full-access call | Substitute | Trade-off |
|---|---|---|
| `fs.readFile` | `<input type="file">`, drag and drop | Person picks each file; a copy, no path |
| `fs.readdir` / `stat` | `<input type="file" webkitdirectory>` | One-time snapshot with sizes and dates |
| `fs.writeFile` | `downloads` capability: `downloads.save({filename, data})` | Confirm dialog, lands in Downloads |
| App state on disk | `db` capability, or IndexedDB | `db` is durable and shared; IndexedDB is per browser and fragile |
| Project files | `files` capability | Claude Code project only, read-only, org members |
| Real paths, commands | `mcp` capability with `host:NAME` (local MCP server) | Scoped tools, consented; Claude app only, outsiders get `null` |
| `childProcess` for compute | WASM in a Web Worker (sqlite, ffmpeg, pyodide) | No OS access |
| `shell.openPath` | An https link, or a tray item's `href` | Web URLs only |
| `os.info()` cpus / memory | `navigator.hardwareConcurrency`, `navigator.deviceMemory` | Rounded memory; no hostname, user, home or uptime |
| `fs.rm`, `shell.trashItem`, `pty` | None | Deliberately unavailable |

The app permissions (`notifications`, `shortcuts`, `overlay`, `menu-bar`) have no authorship check, so anyone can install and allow them: a tray todo app with hotkeys can be shared with anyone.
