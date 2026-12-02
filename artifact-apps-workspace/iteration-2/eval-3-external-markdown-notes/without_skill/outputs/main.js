const { app, BrowserWindow, Menu, dialog, ipcMain } = require('electron')
const fs = require('node:fs/promises')
const path = require('node:path')

const filters = [{ name: 'Markdown', extensions: ['md', 'markdown', 'txt'] }]
let win

function send(channel, ...args) {
  win?.webContents.send(channel, ...args)
}

async function openPath(file) {
  send('opened', { file, text: await fs.readFile(file, 'utf8') })
  win.setTitle(path.basename(file))
}

async function open() {
  const { canceled, filePaths } = await dialog.showOpenDialog(win, { filters, properties: ['openFile'] })
  if (!canceled) await openPath(filePaths[0])
}

ipcMain.handle('save', async (_e, { file, text }) => {
  if (!file) {
    const r = await dialog.showSaveDialog(win, { filters, defaultPath: 'note.md' })
    if (r.canceled) return null
    file = r.filePath
  }
  await fs.writeFile(file, text, 'utf8')
  win.setTitle(path.basename(file))
  return file
})

ipcMain.handle('save-as', async (_e, { text }) => {
  const r = await dialog.showSaveDialog(win, { filters, defaultPath: 'note.md' })
  if (r.canceled) return null
  await fs.writeFile(r.filePath, text, 'utf8')
  win.setTitle(path.basename(r.filePath))
  return r.filePath
})

function createWindow() {
  win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true },
  })
  win.loadFile('index.html')
  win.webContents.once('did-finish-load', () => {
    const f = process.argv.slice(app.isPackaged ? 1 : 2).find((a) => /\.(md|markdown|txt)$/i.test(a))
    if (f) openPath(path.resolve(f))
  })
}

app.on('open-file', (e, file) => {
  e.preventDefault()
  win ? openPath(file) : app.whenReady().then(() => openPath(file))
})

app.whenReady().then(() => {
  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
      {
        label: 'File',
        submenu: [
          { label: 'Open…', accelerator: 'CmdOrCtrl+O', click: open },
          { label: 'Save', accelerator: 'CmdOrCtrl+S', click: () => send('request-save') },
          { label: 'Save As…', accelerator: 'CmdOrCtrl+Shift+S', click: () => send('request-save-as') },
          { type: 'separator' },
          { role: process.platform === 'darwin' ? 'close' : 'quit' },
        ],
      },
      { role: 'editMenu' },
      { role: 'viewMenu' },
    ]),
  )
  createWindow()
  app.on('activate', () => BrowserWindow.getAllWindows().length || createWindow())
})

app.on('window-all-closed', () => process.platform !== 'darwin' && app.quit())
