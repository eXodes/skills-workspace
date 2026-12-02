const { app, BrowserWindow, Tray, Menu, Notification, nativeImage, ipcMain, screen } = require('electron');
const path = require('path');

const DURATIONS = { work: 25 * 60, break: 5 * 60 };
const LABELS = { work: 'Focus', break: 'Break' };

let tray, win;
const state = { mode: 'work', remaining: DURATIONS.work, running: false, sessions: 0 };
let interval = null;

// Draw a 32x32 filled circle at runtime so no binary asset is needed.
function icon(color) {
  const size = 32, buf = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const d = Math.hypot(x - 15.5, y - 15.5);
      if (d <= 13) buf.set([color[2], color[1], color[0], 255], (y * size + x) * 4); // BGRA
    }
  }
  return nativeImage.createFromBitmap(buf, { width: size, height: size, scaleFactor: 2 });
}
const ICONS = { work: icon([226, 75, 60]), break: icon([60, 170, 110]) };

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

function render() {
  tray.setImage(ICONS[state.mode]);
  tray.setToolTip(`${LABELS[state.mode]} ${fmt(state.remaining)}${state.running ? '' : ' (paused)'}`);
  if (process.platform === 'darwin') tray.setTitle(fmt(state.remaining)); // Windows has no tray text; tooltip covers it
  if (win && !win.isDestroyed()) win.webContents.send('state', { ...state, total: DURATIONS[state.mode] });
}

function notify(title, body) {
  if (Notification.isSupported()) new Notification({ title, body }).show();
}

function tick() {
  if (--state.remaining > 0) return render();
  const wasWork = state.mode === 'work';
  if (wasWork) state.sessions++;
  state.mode = wasWork ? 'break' : 'work';
  state.remaining = DURATIONS[state.mode];
  notify(wasWork ? 'Focus session done' : 'Break over',
    wasWork ? 'Take a 5 minute break.' : 'Time to focus again.');
  render(); // keeps running into the next phase
}

function start() { if (state.running) return; state.running = true; interval = setInterval(tick, 1000); render(); }
function pause() { state.running = false; clearInterval(interval); render(); }
function reset() { pause(); state.mode = 'work'; state.remaining = DURATIONS.work; render(); }
function skip() { state.remaining = 1; if (!state.running) start(); tick(); }

function contextMenu() {
  return Menu.buildFromTemplate([
    { label: state.running ? 'Pause' : 'Start', click: () => (state.running ? pause() : start()) },
    { label: 'Reset', click: reset },
    { type: 'separator' },
    { label: 'Quit', role: 'quit' },
  ]);
}

function togglePopup() {
  if (win.isVisible()) return win.hide();
  const t = tray.getBounds();
  const { width, height } = win.getBounds();
  const disp = screen.getDisplayNearestPoint({ x: t.x, y: t.y });
  let x = Math.round(t.x + t.width / 2 - width / 2);
  // Menu bar on top (mac), taskbar usually on bottom (Windows)
  let y = t.y < disp.workArea.y + disp.workArea.height / 2 ? t.y + t.height + 4 : t.y - height - 4;
  x = Math.max(disp.workArea.x, Math.min(x, disp.workArea.x + disp.workArea.width - width));
  win.setPosition(x, y, false);
  win.show();
  render();
}

app.whenReady().then(() => {
  if (process.platform === 'darwin') app.dock.hide();
  if (!app.requestSingleInstanceLock()) return app.quit();
  app.setAppUserModelId('com.example.pomodoro'); // required for Windows toast notifications

  tray = new Tray(ICONS.work);
  tray.on('click', togglePopup);
  tray.on('right-click', () => tray.popUpContextMenu(contextMenu()));

  win = new BrowserWindow({
    width: 260, height: 300, show: false, frame: false, resizable: false,
    skipTaskbar: true, alwaysOnTop: true, fullscreenable: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js') },
  });
  win.loadFile('index.html');
  win.on('blur', () => win.hide());

  ipcMain.on('toggle', () => (state.running ? pause() : start()));
  ipcMain.on('reset', reset);
  ipcMain.on('skip', skip);
  ipcMain.on('quit', () => app.quit());
  render();
});

app.on('window-all-closed', (e) => e.preventDefault());
