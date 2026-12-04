const { app, BrowserWindow, ipcMain, screen } = require("electron");
const path = require("node:path");

let win;

function createWindow() {
  const display = screen.getPrimaryDisplay();
  win = new BrowserWindow({
    width: 390,
    height: 560,
    x: display.workArea.x + display.workArea.width - 420,
    y: display.workArea.y + 80,
    frame: false,
    transparent: true,
    resizable: true,
    alwaysOnTop: true,
    hasShadow: false,
    backgroundColor: "#00000000",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.setAlwaysOnTop(true, "floating");
  win.loadFile(path.join(__dirname, "index.html"));
}

app.whenReady().then(createWindow);
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

ipcMain.on("companion:minimize", () => win?.minimize());
ipcMain.on("companion:close", () => win?.close());
ipcMain.on("companion:pin", (_event, pinned) => {
  if (win && typeof pinned === "boolean") win.setAlwaysOnTop(pinned, "floating");
});