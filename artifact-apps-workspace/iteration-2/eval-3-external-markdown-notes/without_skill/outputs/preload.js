const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('api', {
  save: (file, text) => ipcRenderer.invoke('save', { file, text }),
  saveAs: (text) => ipcRenderer.invoke('save-as', { text }),
  on: (channel, cb) => ipcRenderer.on(channel, (_e, ...a) => cb(...a)),
})
