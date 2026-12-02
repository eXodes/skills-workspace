const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('pomodoro', {
  onState: (cb) => ipcRenderer.on('state', (_e, s) => cb(s)),
  send: (channel) => ['toggle', 'reset', 'skip', 'quit'].includes(channel) && ipcRenderer.send(channel),
});
