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
    electronAPI?: ElectronAPI;
  }
}
