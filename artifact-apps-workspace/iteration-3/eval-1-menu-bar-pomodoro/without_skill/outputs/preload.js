const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('pomodoro', {
  getState: () => ipcRenderer.invoke('get-state'),
  onState: cb => ipcRenderer.on('state', (_e, s) => cb(s)),
  toggle: () => ipcRenderer.send('toggle'),
  reset: () => ipcRenderer.send('reset'),
  quit: () => ipcRenderer.send('quit'),
});
