const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1000,
        height: 800,
        minWidth: 400,
        minHeight: 600,
        backgroundColor: '#09090b', // Cor de fundo do UMLO
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
        },
        icon: path.join(__dirname, 'icon.png') // Opcional, caso adicione um ícone depois
    });

    // Carrega a tela de login inicialmente
    mainWindow.loadFile('login.html');

    // Ocultar menu padrão (opcional, para um visual mais clean de app)
    // Menu.setApplicationMenu(null);

    // Abrir DevTools no desenvolvimento (descomente se precisar)
    // mainWindow.webContents.openDevTools();
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', function () {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') app.quit();
});
