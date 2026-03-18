const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('umloAPI', {
    close: () => ipcRenderer.send('close-app'),
    minimize: () => ipcRenderer.send('minimize-app')
});
