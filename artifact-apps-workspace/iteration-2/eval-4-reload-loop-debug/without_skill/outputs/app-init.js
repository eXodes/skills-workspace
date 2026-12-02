// Run once per load. Deterministic, idempotent.
const W = Number(localStorage.w) || 900;
const H = 600;

// Only touch window options when they differ; no randomness.
if (localStorage.appliedSize !== `${W}x${H}`) {
  localStorage.appliedSize = `${W}x${H}`;
  await desktop.window.setOptions({ width: W, height: H });
}

// Cross-platform accelerator; unregister first so reloads don't collide with a stale registration.
const accel = 'CommandOrControl+Shift+K';
try {
  await desktop.globalShortcut.unregister?.(accel);
  const ok = await desktop.globalShortcut.register(accel, toggle);
  if (ok === false) console.warn(`${accel} taken by another app`);
} catch (e) {
  console.warn('shortcut unavailable', e);
}
