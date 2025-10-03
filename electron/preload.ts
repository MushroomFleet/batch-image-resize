import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // File operations
  openFiles: () => ipcRenderer.invoke('dialog:openFiles'),
  openDirectory: () => ipcRenderer.invoke('dialog:openDirectory'),
  saveImage: (imageData: string, fileName: string, outputPath: string) => 
    ipcRenderer.invoke('file:saveImage', { imageData, fileName, outputPath }),
  getDefaultOutputPath: (sourcePath: string) => 
    ipcRenderer.invoke('file:getDefaultOutputPath', sourcePath),
  directoryExists: (dirPath: string) => 
    ipcRenderer.invoke('file:directoryExists', dirPath),
  createDirectory: (dirPath: string) => 
    ipcRenderer.invoke('file:createDirectory', dirPath),
});

// Type definitions for TypeScript
export interface ElectronAPI {
  openFiles: () => Promise<{
    canceled: boolean;
    files?: Array<{
      path: string;
      name: string;
      directory: string;
      data: string;
      size: number;
    }>;
  }>;
  openDirectory: () => Promise<{
    canceled: boolean;
    path: string;
  }>;
  saveImage: (imageData: string, fileName: string, outputPath: string) => Promise<{
    success: boolean;
    path?: string;
    error?: string;
  }>;
  getDefaultOutputPath: (sourcePath: string) => Promise<string>;
  directoryExists: (dirPath: string) => Promise<boolean>;
  createDirectory: (dirPath: string) => Promise<{ success: boolean; error?: string }>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
