const { app, BrowserWindow, Tray, Notification, ipcMain, nativeImage } = require('electron');
const path = require('path');

const DURATIONS = { work: 25 * 60, break: 5 * 60 };
let tray, win;
let state = { mode: 'work', remaining: DURATIONS.work, running: false };
let timer = null;

const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

function icon() {
  // 16x16 solid red dot, generated so no asset file is needed
  const size = 16, buf = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const inside = (x - 7.5) ** 2 + (y - 7.5) ** 2 <= 49, i = (y * size + x) * 4;
    buf[i] = 230; buf[i + 1] = 57; buf[i + 2] = 70; buf[i + 3] = inside ? 255 : 0;
  }
  return nativeImage.createFromBuffer(buf, { width: size, height: size });
}

function render() {
  const label = fmt(state.remaining);
  tray.setToolTip(`${state.mode === 'work' ? 'Focus' : 'Break'} ${label}`);
  if (process.platform === 'darwin') tray.setTitle(state.running ? label : '');
  if (win && !win.isDestroyed()) win.webContents.send('state', state);
}

function tick() {
  state.remaining--;
  if (state.remaining <= 0) {
    clearInterval(timer); timer = null;
    const done = state.mode;
    state = { mode: done === 'work' ? 'break' : 'work', remaining: DURATIONS[done === 'work' ? 'break' : 'work'], running: false };
    new Notification({
      title: done === 'work' ? 'Focus session complete' : 'Break over',
      body: done === 'work' ? 'Time for a 5 minute break.' : 'Ready for the next session?',
    }).show();
  }
  render();
}

function toggle() {
  if (state.running) { clearInterval(timer); timer = null; }
  else timer = setInterval(tick, 1000);
  state.running = !state.running;
  render();
}

function reset() {
  clearInterval(timer); timer = null;
  state = { mode: 'work', remaining: DURATIONS.work, running: false };
  render();
}

function positionWindow() {
  const b = tray.getBounds(), { width, height } = win.getBounds();
  const { screen } = require('electron');
  const disp = screen.getDisplayNearestPoint({ x: b.x, y: b.y }).workArea;
  let x = Math.round(b.x + b.width / 2 - width / 2);
  x = Math.min(Math.max(x, disp.x), disp.x + disp.width - width);
  const y = process.platform === 'darwin' ? b.y + b.height + 4 : b.y - height - 4;
  win.setPosition(x, Math.max(y, disp.y));
}

app.whenReady().then(() => {
  if (process.platform === 'darwin') app.dock.hide();
  if (process.platform === 'win32') app.setAppUserModelId('com.example.pomodoro');

  tray = new Tray(icon());
  win = new BrowserWindow({
    width: 260, height: 220, show: false, frame: false, resizable: false,
    skipTaskbar: true, alwaysOnTop: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js') },
  });
  win.loadFile('index.html');
  win.on('blur', () => win.hide());

  tray.on('click', () => {
    if (win.isVisible()) return win.hide();
    positionWindow(); win.show(); render();
  });

  ipcMain.on('toggle', toggle);
  ipcMain.on('reset', reset);
  ipcMain.on('quit', () => app.quit());
  ipcMain.handle('get-state', () => state);
  render();
});

app.on('window-all-closed', e => e.preventDefault());
