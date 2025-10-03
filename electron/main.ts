import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.mjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    icon: path.join(__dirname, '../public/favicon.ico'),
  });

  // Load the app
  if (process.env.VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers

// Open file dialog for selecting images
ipcMain.handle('dialog:openFiles', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    properties: ['openFile', 'multiSelections'],
    filters: [
      { name: 'Images', extensions: ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'] },
      { name: 'All Files', extensions: ['*'] }
    ]
  });

  if (result.canceled) {
    return { canceled: true, filePaths: [] };
  }

  // Read files and return as base64
  const filesData = await Promise.all(
    result.filePaths.map(async (filePath) => {
      const buffer = fs.readFileSync(filePath);
      const base64 = buffer.toString('base64');
      const ext = path.extname(filePath).toLowerCase();
      const mimeType = getMimeType(ext);
      
      return {
        path: filePath,
        name: path.basename(filePath),
        directory: path.dirname(filePath),
        data: `data:${mimeType};base64,${base64}`,
        size: buffer.length,
      };
    })
  );

  return { canceled: false, files: filesData };
});

// Open directory dialog for selecting output folder
ipcMain.handle('dialog:openDirectory', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    properties: ['openDirectory', 'createDirectory']
  });

  if (result.canceled) {
    return { canceled: true, path: '' };
  }

  return { canceled: false, path: result.filePaths[0] };
});

// Save processed image
ipcMain.handle('file:saveImage', async (event, { imageData, fileName, outputPath }) => {
  try {
    // Ensure output directory exists
    if (!fs.existsSync(outputPath)) {
      fs.mkdirSync(outputPath, { recursive: true });
    }

    // Remove data URI prefix
    const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');

    const fullPath = path.join(outputPath, fileName);
    fs.writeFileSync(fullPath, buffer);

    return { success: true, path: fullPath };
  } catch (error) {
    console.error('Error saving file:', error);
    return { success: false, error: (error as Error).message };
  }
});

// Get default output path (RESIZED folder at source location)
ipcMain.handle('file:getDefaultOutputPath', async (event, sourcePath: string) => {
  const sourceDir = path.dirname(sourcePath);
  const outputPath = path.join(sourceDir, 'RESIZED');
  return outputPath;
});

// Check if directory exists
ipcMain.handle('file:directoryExists', async (event, dirPath: string) => {
  return fs.existsSync(dirPath);
});

// Create directory
ipcMain.handle('file:createDirectory', async (event, dirPath: string) => {
  try {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    return { success: true };
  } catch (error) {
    return { success: false, error: (error as Error).message };
  }
});

// Helper function to get MIME type
function getMimeType(ext: string): string {
  const mimeTypes: Record<string, string> = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.bmp': 'image/bmp',
    '.webp': 'image/webp',
  };
  return mimeTypes[ext] || 'image/jpeg';
}
