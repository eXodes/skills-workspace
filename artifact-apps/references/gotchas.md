# Gotchas and fit

## Traps

| Symptom | Cause | Fix |
|---|---|---|
| Page reloads forever | `setOptions` options differ between loads (saved size, theme, time) | Pass constant options; restore size with `place()`; compare with `getOptions().applied` |
| `ENOTSUP` at launch | Asking while the window is hidden, as during install | Ask from a click; on load only read state |
| Tray or hotkey vanishes | Nothing survives reload or window close | Re-create on every load when granted |
| Prompts return after an edit | An Allow covers one published version | Batch edits |
| Feature dead for one person | They chose "Don't allow" | Offer `permissions.manage()` |
| Silent refusal, no prompt | Permission missing from the manifest | Declare it |
| `EAGAIN` | 32 shared slots used | Kill processes, unregister shortcuts |
| Letter tile as icon | No `setIcon` call | Set a 256px icon on load |
| Dialog never appears | `confirm()` opens nothing in artifacts | Build confirmation into the page |
| App will not open | Offline or signed out | Expected; unsharing also stops its programs in about 20 minutes |

## When not to use an artifact app

| Aspect | Artifact app | PWA | Electron / Tauri | Native |
|---|---|---|---|---|
| Packaging and signing | None | None | Installers, signing, notarization | Signing, store review |
| Distribution and updates | Share link; updates with each publish | URL; service worker | Own downloads and updater | Stores |
| Platforms | macOS, Windows | Modern browsers | macOS, Windows, Linux | One per codebase |
| Offline | No | Yes | Yes | Yes |
| Windows per app | One | Browser-managed | Unlimited | Unlimited |
| USB, Bluetooth, serial | Not in desktop API | Chromium Web APIs | Yes | Yes |
| Disk and processes | Full access, per-version consent | File pickers only | Unrestricted | Unrestricted |
| OS depth | No background services, login items, file associations | Web APIs | Native modules | Everything |
| AI and integrations | Claude and connectors, no API keys, uses plan limits | Own keys | Own keys | Own keys |

**Artifact app fits:** personal and team tools, utilities leaning on Claude or connectors, quick prototypes, menu bar monitors and file helpers for yourself or inside a Team/Enterprise org.

**Choose something else for:** offline use, Linux, public distribution, background services or login items, full disk access for outsiders, products that must outlive a Claude account.

Docs, Slides and Sheets artifacts do not install.

## Example apps by tier

| App | Permissions | Shows |
|---|---|---|
| Phosphor | full-access | File manager on `fs` and `shell` |
| Footprint | full-access | Disk space explorer |
| Tern | full-access, shortcuts, notifications | Terminal on `pty` with global hotkey |
| Sift | full-access, notifications, menu-bar | Folder rules; Claude sorts files |
| Vitals | full-access, menu-bar, overlay | Performance monitor in tray |
| Bonsai | overlay, menu-bar, full-access | Floating break reminder |
| Debris | full-access | Space junk tracker, multi-file |
| Tally | menu-bar, notifications, shortcuts | Todo app anyone can install |
| Alcove, Marrow | none | Apartment planner, body atlas |
| Linnet | no manifest | Layered image editor |

## Manual install

In Claude Desktop: open the artifact, then its title menu or right-click, then **Install as app** (also under Share). Uninstall from File, Apps. Apps live in the Claude Apps folder (Applications on Mac, Start menu on Windows).

Sources: [support article](https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app), [Install as app guide](https://claude.com/resources/articles/install-as-app). Runtime contract 0.2.99; beta, details may change.
