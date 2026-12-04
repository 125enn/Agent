const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("companionDesktop", {
  minimize: () => ipcRenderer.send("companion:minimize"),
  close: () => ipcRenderer.send("companion:close"),
  setPinned: (pinned) => ipcRenderer.send("companion:pin", Boolean(pinned))
});