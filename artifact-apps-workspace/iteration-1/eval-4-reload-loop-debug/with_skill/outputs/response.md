Two separate bugs: your `setOptions` values change between loads, and `Control+Alt` shortcuts are invalid on Windows.

## 1. Reload loop

`setOptions` with options that differ from the window's current ones **rebuilds the window and reloads the page**.

- With `localStorage.w` unset, `||` falls through to `900 + Math.round(Math.random())`, which is 900 or 901 at random. Each load has about a 50% chance of differing and reloading again.
- With `localStorage.w` set, any change to the saved value triggers another reload on the next call. If the page rewrites it on load or resize, that can keep looping.

**Fix:** pass constants to `setOptions`. Restore the saved width with `place()`, which resizes without a reload.

## 2. Windows shortcut errors

On Windows, `globalShortcut.register` rejects any chord containing Control+Alt with `EINVAL`. Only Control+Shift or Alt+Shift plus a key work. Use `Alt+Shift+K`.

Registering "right away" is also a problem. A first call that needs permission rejects with `ENOTSUP` while the window is hidden, as it is during install. On load, only read the permission state, and ask from a click.

## Fixed code

The manifest tag must list `shortcuts`, otherwise the call is refused without a prompt. `toggle` is your existing function.

```html
<script type="application/json" id="claude-artifacts-manifest">{"permissions": ["shortcuts"]}</script>
<button id="enable" hidden></button>
<p id="status"></p>
<script type="module">
const report = (e) => (document.querySelector("#status").textContent = `Unavailable: ${e.message}`);
const desktop = await claude.use("desktop");

if (desktop?.window) {
  // Constant options: never derive these from storage, time or randomness
  await desktop.window.setOptions({ width: 900, height: 600 }).catch(report);

  const width = Number(localStorage.w);
  if (width) await desktop.window.place({ width, height: 600 }).catch(report);
  addEventListener("resize", async () => {
    const bounds = await desktop.window.getBounds().catch(report);
    if (bounds) localStorage.w = bounds.width;
  });

  const KEY = "Alt+Shift+K";
  const button = document.querySelector("#enable");
  const sync = async () => {
    const state = await desktop.permissions.state("shortcuts");
    button.hidden = state !== "prompt" && state !== "denied";
    button.textContent = state === "denied" ? "Open permissions" : "Enable shortcut";
    button.onclick = () =>
      (state === "denied"
        ? desktop.permissions.manage()
        : desktop.permissions.request(["shortcuts"])
      ).then(sync).catch(report);
    if (state === "granted") {
      const ok = await desktop.globalShortcut.register(KEY, toggle).catch(report);
      if (ok === false) report(new Error(`${KEY} was not registered`));
    }
  };
  await sync();
}
</script>
```

## After you publish

- Each new version asks for the shortcut permission again, so click **Enable shortcut** once.
- The shortcut is dropped on reload or window close. The code registers it again on every load.
- I have not run this in an installed app. Check that it stays loaded after relaunch, and have your colleague test the shortcut on Windows.
