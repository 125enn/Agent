const { contextBridge, ipcRenderer } = require("electron");
const { getMoodFromText, createChatMessage } = require("./companion-state");

contextBridge.exposeInMainWorld("companionDesktop", {
  minimize: () => ipcRenderer.send("companion:minimize"),
  close: () => ipcRenderer.send("companion:close"),
  setPinned: (pinned) => ipcRenderer.send("companion:pin", Boolean(pinned)),
  getMoodFromText: (text) => getMoodFromText(text),
  createChatMessage: (text, role) => createChatMessage(text, role)
});