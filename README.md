# Batch-Image-Resize

**Version 1.0.0**

A powerful desktop application for batch resizing images based on megapixel targets with automatic aspect ratio preservation.

![Windows](https://img.shields.io/badge/Windows-0078D6?style=flat&logo=windows&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-47848F?style=flat&logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)

---

## 📖 Introduction

Batch-Image-Resize is a professional-grade desktop tool designed for photographers, content creators, and anyone who needs to resize multiple images efficiently. Unlike traditional image resizers that work with pixel dimensions, this app uses **megapixel targets** to ensure consistent file sizes across images with different aspect ratios.

### Why Batch-Image-Resize?

- **Uninterrupted Workflow**: Process hundreds of images with a single click - no dialogs, no interruptions
- **Megapixel-Based**: Set target megapixels instead of exact dimensions for consistent results
- **Smart Defaults**: Automatically saves to source directory with timestamps to prevent overwrites
- **Professional Tools**: Aspect ratio cropping, divisible-by constraints for video/AI processing
- **Native Performance**: Built with Electron for native Windows integration and file system access

---

## ✨ Features

### Core Functionality
- **Batch Processing**: Resize unlimited images in one operation
- **Megapixel Targeting**: Specify target megapixels (e.g., 12MP) instead of exact dimensions
- **Aspect Ratio Preservation**: Maintains original image proportions automatically
- **Optional Aspect Ratio Cropping**: Force images to specific ratios (16:9, 4:3, 1:1, etc.)
- **Timestamp Filenames**: Automatic timestamping prevents overwriting original files
- **Silent File Saving**: No save dialogs - files automatically saved to source directory

### Advanced Options
- **Divisible-By Constraints**: Ensure dimensions are divisible by 8, 16, 32, etc. (perfect for video/AI)
- **Rounding Direction**: Choose to round dimensions up or down
- **Quality Control**: High-quality JPEG compression (92% quality)
- **Live Preview**: See calculated dimensions before processing

### User Experience
- **Native File Dialogs**: Windows-native file selection
- **Progress Tracking**: Real-time progress bar during batch operations
- **Image Previews**: Thumbnail previews of loaded images
- **Drag & Drop**: (Browser mode only)

---

## 🚀 Installation (For Users)

### System Requirements
- **Operating System**: Windows 10 or later (64-bit)
- **Disk Space**: ~150 MB for installation
- **RAM**: 4 GB minimum (8 GB recommended for large batches)

### Installation Steps

1. **Download the Installer**
   - Go to the [Releases](../../releases) page
   - Download `Batch-Image-Resize Setup 1.0.0.exe`

2. **Run the Installer**
   - Double-click the downloaded `.exe` file
   - Windows may show a security warning - click "More info" then "Run anyway"
   - Follow the installation wizard

3. **Launch the App**
   - Find "Batch-Image-Resize" in your Start Menu
   - Or use the desktop shortcut if created

4. **First Time Use**
   - The app will open in a native window
   - You're ready to start resizing images!

---

## 📚 How to Use

### Quick Start Guide

1. **Select Images**
   - Click the large "Select Images" button
   - Use the Windows file dialog to choose one or more images
   - Supported formats: JPG, PNG, GIF, BMP, WebP

2. **Configure Parameters** (Optional)
   ```
   Default settings work great for most use cases!
   ```
   
   **Target Megapixels**: Default is 12MP
   - Sets the target file size in megapixels
   - Dimensions are calculated automatically to hit this target
   
   **Use Target Aspect Ratio**: Default is OFF
   - Enable to force images to a specific aspect ratio
   - Choose from: 16:9, 4:3, 1:1, 21:9, and more
   
   **Divisible By**: Default is 32
   - Ensures dimensions are divisible by this number
   - Useful for video encoding or AI processing
   - Common values: 8, 16, 32, 64
   
   **Rounding**: Default is UP
   - Rounds calculated dimensions up or down

3. **Resize Images**
   - Click "Resize All Images"
   - Watch the progress bar
   - Files are automatically saved!

4. **Find Your Images**
   - Resized images are saved in the same folder as your source images
   - Filenames include timestamp: `photo_12MP_20250103_045300.jpg`
   - Original files are never modified

### Example Workflow

**Scenario**: Resize 100 vacation photos to 12MP for Instagram

```
1. Click "Select Images" → Choose all 100 photos
2. Leave settings at default (12MP, preserve aspect ratio)
3. Click "Resize All Images"
4. Wait ~30 seconds
5. Done! Find resized images in source folder with timestamps
```

### File Naming Convention

Files are automatically named with this pattern:
```
original_name_12MP_20250103_045300.jpg
├─ original name (preserved)
├─ megapixel target
└─ timestamp (year/month/day_hour/min/sec)
```

With aspect ratio cropping enabled:
```
original_name_12MP_16x9_20250103_045300.jpg
                    └─ aspect ratio
```

### Tips & Best Practices

- **Batch Size**: Process hundreds of images at once - the app handles it efficiently
- **Originals are Safe**: Timestamp naming ensures originals are never overwritten
- **Quality**: 92% JPEG quality provides excellent results with manageable file sizes
- **Divisible-By**: Use 32 for Stable Diffusion, 16 for most video work, 8 for general use
- **Aspect Ratio**: Enable only if you need specific dimensions (crops from center)

---

## 👨‍💻 For Developers

### Prerequisites

- **Bun**: v1.0 or later ([Install Bun](https://bun.sh))
- **Node.js**: v18 or later (for compatibility)
- **Git**: For cloning the repository

### Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Batch-Image-Resize.git
   cd Batch-Image-Resize
   ```

2. **Install Dependencies**
   ```bash
   bun install
   ```
   This installs all required packages including Electron, React, and build tools.

3. **Run Development Mode**
   ```bash
   bun run electron:dev
   ```
   This starts the Electron app with hot-reload enabled.

### Development Commands

```bash
# Start Electron app in development mode
bun run electron:dev

# Start Vite dev server only (browser mode)
bun run dev

# Build for production
bun run build

# Lint code
bun run lint

# Preview production build
bun run preview
```

### Building the Application

#### Build for Windows
```bash
bun run electron:build:win
```
Output: `release/Batch-Image-Resize Setup 1.0.0.exe`

#### Build for macOS
```bash
bun run electron:build:mac
```
Output: `release/Batch-Image-Resize-1.0.0.dmg`

#### Build for Linux
```bash
bun run electron:build:linux
```
Output: `release/Batch-Image-Resize-1.0.0.AppImage`

#### Build for All Platforms
```bash
bun run electron:build
```

### Project Structure

```
Batch-Image-Resize/
├── electron/              # Electron main process
│   ├── main.ts           # Main process entry point
│   └── preload.ts        # Preload script (IPC bridge)
├── src/                  # React application
│   ├── components/       # React components
│   │   ├── ResizeInterface.tsx
│   │   ├── FileUpload.tsx
│   │   ├── ImagePreview.tsx
│   │   ├── ParameterControls.tsx
│   │   └── ui/          # Shadcn/ui components
│   ├── utils/           # Utility functions
│   │   ├── imageProcessor.ts
│   │   └── resizeCalculations.ts
│   ├── types/           # TypeScript types
│   └── hooks/           # Custom React hooks
├── public/              # Static assets
├── release/             # Build output
└── package.json         # Project configuration
```

### Tech Stack

**Frontend:**
- React 18 with TypeScript
- Vite (build tool)
- Tailwind CSS
- Shadcn/ui (component library)
- Radix UI primitives

**Desktop:**
- Electron 38
- electron-builder (packaging)
- IPC communication (secure)

**Image Processing:**
- Canvas API
- High-quality resampling
- Base64 encoding for Electron IPC

**Development:**
- Bun (package manager & runtime)
- ESLint (linting)
- TypeScript (type safety)

### Architecture Notes

#### Electron IPC Communication
The app uses a secure IPC architecture:
1. **Main Process** (`electron/main.ts`): Handles file system operations
2. **Preload Script** (`electron/preload.ts`): Exposes safe APIs to renderer
3. **Renderer Process** (React app): UI and image processing

#### Image Processing Flow
1. User selects images via native dialog
2. Main process reads files and encodes to base64
3. Renderer decodes and processes with Canvas API
4. Processed images sent back to main process
5. Main process writes files to disk

#### Why Two Processing Steps?
- **Resize first**: Reduces image to target megapixels
- **Crop second** (if enabled): Crops to exact aspect ratio
- This approach maintains quality while achieving target dimensions

### Common Development Tasks

#### Add a New Aspect Ratio
Edit `src/utils/resizeCalculations.ts`:
```typescript
export const ASPECT_RATIOS: AspectRatio[] = [
  // ... existing ratios
  { label: '2:1 (Ultra-wide)', value: '2:1', ratio: 2 },
];
```

#### Change Default Settings
Edit `src/components/ResizeInterface.tsx`:
```typescript
const { params, dimensions, updateParams } = useResizeCalculator({
  targetMegapixels: 12,  // Change default MP
  divisibleBy: 32,       // Change default divisor
  // ...
});
```

#### Modify Output Path Logic
Edit `electron/main.ts` in the `file:getDefaultOutputPath` handler.

### Troubleshooting

**Problem**: Electron API not available
- **Solution**: Ensure you're using `bun run electron:dev` not `bun run dev`
- Check console for "Mode: Electron | API Available: Yes"

**Problem**: Build fails with icon error
- **Solution**: Icon requirements are removed in current config
- Or provide a 256x256+ .ico file

**Problem**: Files saving as browser downloads
- **Solution**: Preload script not loading - check `electron/main.ts` preload path

---

## 🔧 Build Configuration

### electron-builder Configuration

Located in `package.json` under the `build` key:

```json
{
  "appId": "com.batchimageresize.app",
  "productName": "Batch-Image-Resize",
  "directories": {
    "output": "release"
  },
  "files": [
    "dist/**/*",
    "dist-electron/**/*"
  ],
  "win": {
    "target": ["nsis"]
  }
}
```

### Version Management

Update version in `package.json`:
```json
{
  "version": "1.0.0"
}
```

This version appears in:
- Installer filename
- App title bar
- About dialog

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Guidelines
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📧 Support

If you encounter any issues or have questions:
- Open an [Issue](../../issues)
- Check existing issues for solutions
- Provide detailed bug reports with steps to reproduce

---

## 🙏 Acknowledgments

Built with:
- [Electron](https://www.electronjs.org/)
- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Shadcn/ui](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/)

---

**Made with ❤️ for efficient image processing**
