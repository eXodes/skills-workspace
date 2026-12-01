const { app, Tray, Menu, Notification, nativeImage } = require('electron');
const { LABELS, duration, next, format } = require('./timer');

const isMac = process.platform === 'darwin';

let tray;
let phase = 'focus';
let done = 0;
let remaining = duration(phase);
let endsAt = null; // wall-clock deadline, so sleep and timer throttling cannot cause drift
let notification; // held so it is not garbage collected before it is clicked

// Drawn in code to avoid shipping image files: a ring, black on macOS (template image), red elsewhere.
function icon() {
  const size = 32;
  const pixels = Buffer.alloc(size * size * 4); // BGRA
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const r = Math.hypot(x - 15.5, y - 15.5);
      if (r > 14 || r < 8) continue;
      pixels.set(isMac ? [0, 0, 0, 255] : [53, 57, 229, 255], (y * size + x) * 4);
    }
  }
  const image = nativeImage.createFromBitmap(pixels, { width: size, height: size, scaleFactor: 2 });
  image.setTemplateImage(isMac);
  return image;
}

const timeLeft = () => (endsAt ? endsAt - Date.now() : remaining);

function render() {
  const time = format(timeLeft());
  tray.setToolTip(`${LABELS[phase]} ${time}${endsAt ? '' : ' (paused)'}`);
  // Only macOS can show text next to the icon.
  if (isMac) tray.setTitle(time, { fontType: 'monospacedDigit' });
}

// Rebuilt only on state changes, so an open menu is not replaced every second.
function update() {
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: `${LABELS[phase]} · ${done} focus sessions done`, enabled: false },
    { label: endsAt ? 'Pause' : 'Start', click: toggle },
    { label: 'Reset', click: () => set(phase) },
    { label: 'Skip', click: () => set(next(phase, done).phase) },
    { type: 'separator' },
    {
      label: 'Open at login',
      type: 'checkbox',
      checked: app.getLoginItemSettings().openAtLogin,
      click: (item) => app.setLoginItemSettings({ openAtLogin: item.checked }),
    },
    { label: 'Quit', role: 'quit' },
  ]));
  render();
}

function set(newPhase) {
  phase = newPhase;
  remaining = duration(phase);
  endsAt = null;
  update();
}

function toggle() {
  if (endsAt) {
    remaining = timeLeft();
    endsAt = null;
  } else {
    endsAt = Date.now() + remaining;
  }
  update();
}

function finish() {
  const ended = LABELS[phase];
  const upcoming = next(phase, done);
  done = upcoming.done;
  set(upcoming.phase);
  notification = new Notification({
    title: `${ended} finished`,
    body: `Click to start: ${LABELS[phase]}`,
  });
  notification.on('click', () => { if (!endsAt) toggle(); });
  notification.on('failed', (_event, error) => console.error('Notification failed:', error));
  notification.show();
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  // Windows drops notifications unless this matches the installer's shortcut (build.appId).
  if (process.platform === 'win32') {
    app.setAppUserModelId(app.isPackaged ? 'com.example.pomodoro' : process.execPath);
  }

  app.whenReady().then(() => {
    app.dock?.hide();
    tray = new Tray(icon());
    // Windows opens the menu on right-click only by default.
    if (process.platform === 'win32') tray.on('click', () => tray.popUpContextMenu());
    update();
    setInterval(() => {
      if (!endsAt) return;
      if (timeLeft() <= 0) finish();
      else render();
    }, 500);
  });
}
