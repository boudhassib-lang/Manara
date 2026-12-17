const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
function createWindow() {
  const w = new BrowserWindow({
    width: 1100, height: 760, minWidth: 360, minHeight: 560,
    backgroundColor: '#0a0e1f', title: 'Manara',
    icon: path.join(__dirname, '../icons/icon-512.png'),
    webPreferences: { contextIsolation: true, sandbox: true }
  });
  w.setMenuBarVisibility(false);
  w.loadFile(path.join(__dirname, '../www/index.html'));
  w.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}
app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
