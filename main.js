const { app, BrowserWindow, Menu, ipcMain, Tray, nativeImage } = require('electron');
const path = require('path');

let mainWindow;
let tray;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 380,
        height: 720,
        minWidth: 380,
        minHeight: 720,
        maxWidth: 380,
        maxHeight: 720,
        frame: false,
        backgroundColor: '#09090b',
        webPreferences: {
            preload: path.join(__dirname, 'preload/preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        },
        icon: path.join(__dirname, 'assets/img/icon.png')
    });

    mainWindow.loadFile(path.join(__dirname, 'pages/loading.html'));

    Menu.setApplicationMenu(null);

    // Evita que o app feche ao apenas "fechar" a janela se quisermos manter no tray
    // Mas o user pediu "click sair -> fecha real", então vamos manter o comportamento padrão
}

function createTray() {
    const iconPath = path.join(__dirname, 'assets/img/icon.png');
    const icon = nativeImage.createFromPath(iconPath);
    tray = new Tray(icon.resize({ width: 16, height: 16 }));

    const contextMenu = Menu.buildFromTemplate([
        { label: 'Abrir UMLO', click: () => mainWindow.show() },
        { type: 'separator' },
        { label: 'Sair', click: () => app.quit() }
    ]);

    tray.setToolTip('UMLO Desktop');
    tray.setContextMenu(contextMenu);

    tray.on('click', () => {
        mainWindow.isVisible() ? mainWindow.hide() : mainWindow.show();
    });
}

// IPC Handlers
ipcMain.on('close-app', () => {
    app.quit();
});

ipcMain.on('minimize-app', () => {
    if (mainWindow) mainWindow.hide(); // "some" e vai pro tray (esconde da taskbar)
});

app.whenReady().then(() => {
    createWindow();
    createTray();

    app.on('activate', function () {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') app.quit();
});
