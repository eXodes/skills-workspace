Two separate bugs: the random width causes the reload loop, and Windows refuses `Control+Alt` chords.

## 1. Reload loop

`window.setOptions` rebuilds the window and **reloads the page** whenever the options differ from the ones the window has.

With `localStorage.w` unset (or not a number), your expression is `900 + Math.round(Math.random())`, which is 900 or 901 at random. Each load can ask for a different width, so it reloads again. A saved width that changes between loads also triggers a reload.

**Fix:** pass constant options to `setOptions`, and apply the saved width with `window.place`, which resizes without reloading.

## 2. Windows shortcut errors

On Windows, `globalShortcut.register` rejects with `EINVAL` for any `Control+Alt` chord. Use `Control+Shift+K` or `Alt+Shift+K` there.

Registering on load is also fragile. The first call asks for permission, and it rejects `ENOTSUP` while the window is hidden, as it is during install. Check the permission state first, and ask from a click.

## Fixed code

```html
<script type="application/json" id="claude-artifacts-manifest">{"permissions": ["shortcuts"]}</script>
<button id="enable" hidden>Enable shortcut</button>
<p id="status"></p>
<script type="module">
const desktop = await claude.use("desktop");
const button = document.querySelector("#enable");
const status = document.querySelector("#status");

if (desktop?.window) {
  // Must be identical on every load.
  await desktop.window.setOptions({ width: 900, height: 600 }).catch(console.error);

  const width = Number(localStorage.w);
  if (width) await desktop.window.place({ width }).catch(console.error);

  const key = (await desktop.os.platform()) === "win32" ? "Control+Shift+K" : "Control+Alt+K";

  const register = async () => {
    try {
      const ok = await desktop.globalShortcut.register(key, toggle); // your existing toggle
      status.textContent = ok ? `Shortcut: ${key}` : `Could not register ${key}`;
      button.hidden = true;
    } catch (error) {
      status.textContent = `Shortcut unavailable: ${error.message}`;
    }
  };

  const state = await desktop.permissions.state("shortcuts");
  if (state === "granted") await register();
  else if (state === "prompt") {
    button.hidden = false;
    button.onclick = register;
  } else if (state === "denied") {
    button.hidden = false;
    button.textContent = "Open permissions";
    button.onclick = () => desktop.permissions.manage().catch(console.error);
  } else status.textContent = "Shortcut unavailable";
}
</script>
```

## Check these too

- **Republish with the manifest tag.** `"shortcuts"` must be listed there, and the artifact must declare `capabilities: {desktop: {}}`.
- **Expect to be asked again.** An Allow lasts only until a newer published version loads, so the button will reappear after updates.
- **Show the real key.** Windows users get a different chord, so any help text should use `key`.
