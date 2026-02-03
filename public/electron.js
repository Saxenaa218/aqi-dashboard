const { app, BrowserWindow, Tray, Menu, ipcMain, desktopCapturer, dialog } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');
const fs = require('fs');

let tray = null;
let recorderWindow = null;
let isRecording = false;
let recordingStartTime = null;
let recordingTimer = null;

function createTray() {
  // Create a tray icon
  const iconPath = path.join(__dirname, 'record-icon.png');

  // Create a simple icon if it doesn't exist (colored circle)
  // For production, you'd want to use actual icon files
  tray = new Tray(createTrayIcon('idle'));

  updateTrayMenu();
}

function createTrayIcon(state) {
  // In a real app, you'd use different icon files for different states
  // For now, we'll use the same icon path
  // You can create icons later: record-icon.png, recording-icon.png, etc.
  return path.join(__dirname, 'record-icon.png');
}

function updateTrayMenu() {
  const contextMenu = Menu.buildFromTemplate([
    {
      label: isRecording ? 'Recording...' : 'Screen Recorder',
      enabled: false
    },
    { type: 'separator' },
    {
      label: isRecording ? 'Stop Recording' : 'Start Recording',
      click: () => {
        if (isRecording) {
          stopRecording();
        } else {
          startRecording();
        }
      }
    },
    {
      label: 'Open Recorder Window',
      click: () => {
        if (recorderWindow) {
          recorderWindow.show();
        } else {
          createRecorderWindow();
        }
      }
    },
    { type: 'separator' },
    {
      label: 'Quit',
      click: () => {
        app.quit();
      }
    }
  ]);

  tray.setContextMenu(contextMenu);

  // Update tooltip
  if (isRecording && recordingStartTime) {
    const elapsed = Math.floor((Date.now() - recordingStartTime) / 1000);
    const minutes = Math.floor(elapsed / 60);
    const seconds = elapsed % 60;
    tray.setToolTip(`Recording: ${minutes}:${seconds.toString().padStart(2, '0')}`);
  } else {
    tray.setToolTip('Screen Recorder - Click to start recording');
  }
}

function createRecorderWindow() {
  recorderWindow = new BrowserWindow({
    width: 400,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true
    },
    title: 'Screen Recorder',
    resizable: true,
    minimizable: true,
    show: false
  });

  // Load the React app
  recorderWindow.loadURL(
    isDev
      ? 'http://localhost:3000'
      : `file://${path.join(__dirname, '../build/index.html')}`
  );

  recorderWindow.once('ready-to-show', () => {
    recorderWindow.show();
  });

  recorderWindow.on('closed', () => {
    recorderWindow = null;
  });

  // Hide instead of close when user clicks X
  recorderWindow.on('close', (event) => {
    if (!app.isQuitting) {
      event.preventDefault();
      recorderWindow.hide();
    }
  });
}

function startRecording() {
  if (isRecording) return;

  isRecording = true;
  recordingStartTime = Date.now();

  // Update tray icon to recording state
  tray.setImage(createTrayIcon('recording'));
  updateTrayMenu();

  // Send message to renderer if window exists
  if (recorderWindow) {
    recorderWindow.webContents.send('recording-started');
  }

  // Start timer to update tray tooltip
  recordingTimer = setInterval(() => {
    updateTrayMenu();
    if (recorderWindow) {
      const elapsed = Math.floor((Date.now() - recordingStartTime) / 1000);
      recorderWindow.webContents.send('recording-time-update', elapsed);
    }
  }, 1000);
}

function stopRecording() {
  if (!isRecording) return;

  isRecording = false;
  recordingStartTime = null;

  // Clear timer
  if (recordingTimer) {
    clearInterval(recordingTimer);
    recordingTimer = null;
  }

  // Update tray icon to idle state
  tray.setImage(createTrayIcon('idle'));
  updateTrayMenu();

  // Send message to renderer if window exists
  if (recorderWindow) {
    recorderWindow.webContents.send('recording-stopped');
  }
}

// IPC Handlers
ipcMain.handle('get-sources', async () => {
  try {
    const sources = await desktopCapturer.getSources({
      types: ['screen', 'window'],
      thumbnailSize: { width: 150, height: 150 }
    });
    return sources;
  } catch (error) {
    console.error('Error getting sources:', error);
    return [];
  }
});

ipcMain.on('start-recording', () => {
  startRecording();
});

ipcMain.on('stop-recording', () => {
  stopRecording();
});

ipcMain.handle('save-recording', async (event, buffer) => {
  try {
    const { filePath } = await dialog.showSaveDialog({
      buttonLabel: 'Save Recording',
      defaultPath: `screen-recording-${Date.now()}.webm`,
      filters: [
        { name: 'WebM Video', extensions: ['webm'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    });

    if (filePath) {
      fs.writeFileSync(filePath, Buffer.from(buffer));
      return { success: true, path: filePath };
    }
    return { success: false, message: 'Save cancelled' };
  } catch (error) {
    console.error('Error saving recording:', error);
    return { success: false, message: error.message };
  }
});

ipcMain.handle('get-recording-status', () => {
  return {
    isRecording,
    startTime: recordingStartTime
  };
});

// App lifecycle
app.on('ready', () => {
  createTray();
  createRecorderWindow();

  // Don't show window by default, only tray icon
  if (recorderWindow) {
    recorderWindow.hide();
  }
});

app.on('window-all-closed', (e) => {
  // Don't quit on window close, keep running in tray
  e.preventDefault();
});

app.on('before-quit', () => {
  app.isQuitting = true;
});

app.on('activate', () => {
  if (recorderWindow === null) {
    createRecorderWindow();
  } else {
    recorderWindow.show();
  }
});
