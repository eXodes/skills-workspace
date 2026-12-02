# Reload loop + Windows shortcut errors

I can't see your runtime or its docs, so the API behaviour below is inferred from your snippet. Check it against the docs for your `desktop` API.

## 1. Reload loop: `Math.random()` in `setOptions`

```js
width: Number(localStorage.w) || 900 + Math.round(Math.random())
```

- `localStorage.w` is never written, so the fallback runs on every load.
- The fallback is 900 or 901, picked at random. It is a different value on each load.
- If `setOptions` reloads the page when options change, or fires a resize that triggers a reload, the width differs from the last one about half the time. That reapplies the options, reloads again, and the loop continues.
- The loop is most likely a side effect of calling `setOptions` unconditionally at startup. The random jitter is what keeps it from settling.

Fix: make the value deterministic, and only apply it when it differs from the current size.

```js
const W = Number(localStorage.w) || 900;
if (window.outerWidth !== W) {
  await desktop.window.setOptions({ width: W, height: 600 });
}
// persist user resizes instead of re-asserting a default
addEventListener('resize', () => { localStorage.w = window.outerWidth; });
```

If the window still reloads after that, guard with a one-shot flag:

```js
if (!sessionStorage.sized) {
  sessionStorage.sized = '1';
  await desktop.window.setOptions({ width: W, height: 600 });
}
```

Also, remove the `Math.random()`. If the point was to dodge a size-cache, set the size once with a fixed value.

## 2. `globalShortcut.register('Control+Alt+K', toggle)` fails on Windows

Likely causes:

- **Ctrl+Alt is AltGr on many Windows layouts** (German, French, Polish and others). `Ctrl+Alt+K` can type a character, so the OS or the layout may refuse the registration. A US layout is usually fine, which explains why only your colleague sees the error.
- **Another app already owns the combo.** Windows allows only one owner per global hotkey, and registration fails or returns `false`.
- **You register on every load.** With the reload loop above, you register repeatedly without unregistering. Duplicate registrations of the same accelerator fail.
- **`Control` vs `CommandOrControl`.** On macOS you probably want Cmd. `CommandOrControl` is the portable spelling.

Fix:

```js
const accel = 'CommandOrControl+Shift+K'; // avoid Ctrl+Alt (AltGr)
try {
  const ok = await desktop.globalShortcut.register(accel, toggle);
  if (!ok) console.warn('shortcut unavailable, continue without it');
} catch (e) {
  console.warn('shortcut failed', e); // don't crash startup
}
addEventListener('beforeunload', () => desktop.globalShortcut.unregister(accel));
```

- Treat the shortcut as optional. A failed register must not break startup.
- Let users rebind it, and store the choice in `localStorage`.

## Order of work

1. Remove `Math.random()` and guard `setOptions`. This should end the loop.
2. Switch the shortcut off `Ctrl+Alt`, handle failure, and unregister on unload.
3. Re-test on Windows with a non-US layout.
4. If the loop persists, log in the page (`console.log('boot', performance.now())`) to confirm what triggers each reload.
