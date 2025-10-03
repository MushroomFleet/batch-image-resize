import { useState } from 'react';
import { useResizeCalculator } from '../hooks/useResizeCalculator';
import { ImageFile } from '../types/resize.types';
import { getImageDimensions, calculateDimensionsFromMegapixels, calculateCropDimensions, ASPECT_RATIOS } from '../utils/resizeCalculations';
import { resizeImage, resizeAndCropImage } from '../utils/imageProcessor';
import { FileUpload } from './FileUpload';
import { ImagePreview } from './ImagePreview';
import { ParameterControls } from './ParameterControls';
import { DimensionsDisplay } from './DimensionsDisplay';
import { OutputPathSelector } from './OutputPathSelector';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Download, Zap, FolderOpen } from 'lucide-react';
import { toast } from 'sonner';

export const ResizeInterface = () => {
  const [imageFiles, setImageFiles] = useState<ImageFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [outputPath, setOutputPath] = useState<string>('');
  const [sourceDirectory, setSourceDirectory] = useState<string>('');

  const { params, dimensions, updateParams } = useResizeCalculator({
    targetMegapixels: 12,
    aspectRatio: '16:9',
    useTargetAspectRatio: false,
    divisibleBy: 32,
    useDivisibleBy: true,
    roundingDirection: 'up',
  });

  // Check if running in Electron
  const isElectron = typeof window !== 'undefined' && window.electronAPI !== undefined;

  // Handle native Electron file selection
  const handleElectronFileSelect = async () => {
    if (!window.electronAPI) return;

    try {
      const result = await window.electronAPI.openFiles();
      
      if (result.canceled || !result.files || result.files.length === 0) {
        return;
      }

      const imageFilePromises = result.files.map(async (fileData) => {
        const { width, height } = await getImageDimensions(fileData.data);
        return {
          id: `${fileData.name}-${Date.now()}-${Math.random()}`,
          file: dataURItoFile(fileData.data, fileData.name),
          preview: fileData.data,
          originalWidth: width,
          originalHeight: height,
          originalAspectRatio: width / height,
          sourcePath: fileData.path,
        };
      });

      const loadedImages = await Promise.all(imageFilePromises);
      setImageFiles(prev => [...prev, ...loadedImages]);
      
      // Set source directory from first file if not already set
      if (result.files.length > 0 && !sourceDirectory) {
        const firstFileDir = result.files[0].directory;
        setSourceDirectory(firstFileDir);
        
        // Set default output path (RESIZED folder)
        if (!outputPath && window.electronAPI) {
          const defaultPath = await window.electronAPI.getDefaultOutputPath(result.files[0].path);
          setOutputPath(defaultPath);
        }
      }
      
      toast.success(`Added ${loadedImages.length} image${loadedImages.length > 1 ? 's' : ''}`);
    } catch (error) {
      console.error('Error loading images:', error);
      toast.error('Failed to load images');
    }
  };

  const handleFilesSelected = async (files: File[]) => {
    try {
      const imageFilePromises = files.map(async (file) => {
        const { width, height } = await getImageDimensions(file);
        return {
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          file,
          preview: URL.createObjectURL(file),
          originalWidth: width,
          originalHeight: height,
          originalAspectRatio: width / height,
        };
      });

      const loadedImages = await Promise.all(imageFilePromises);
      setImageFiles(prev => [...prev, ...loadedImages]);
      toast.success(`Added ${loadedImages.length} image${loadedImages.length > 1 ? 's' : ''}`);
    } catch (error) {
      console.error('Error loading images:', error);
      toast.error('Failed to load some images');
    }
  };

  // Helper function to convert data URI to File
  const dataURItoFile = (dataURI: string, filename: string): File => {
    const arr = dataURI.split(',');
    const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  };

  // Helper function to get image dimensions from data URI
  const getImageDimensions = (src: string | File): Promise<{ width: number; height: number }> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        resolve({ width: img.width, height: img.height });
      };
      img.onerror = reject;
      
      if (typeof src === 'string') {
        img.src = src;
      } else {
        img.src = URL.createObjectURL(src);
      }
    });
  };

  const handleRemoveImage = (id: string) => {
    setImageFiles(prev => {
      const image = prev.find(img => img.id === id);
      if (image) {
        URL.revokeObjectURL(image.preview);
      }
      return prev.filter(img => img.id !== id);
    });
  };

  // Generate timestamp for filenames
  const getTimestamp = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    return `${year}${month}${day}_${hours}${minutes}${seconds}`;
  };

  const handleBatchResize = async () => {
    if (imageFiles.length === 0) {
      toast.error('No images to resize');
      return;
    }

    setIsProcessing(true);
    setProgress(0);

    try {
      // Determine output path
      let finalOutputPath = outputPath;
      
      // If no output path set and in Electron mode, use source directory or RESIZED folder
      if (!finalOutputPath && isElectron && window.electronAPI) {
        const firstImagePath = imageFiles[0].sourcePath || '';
        if (firstImagePath) {
          // Use source directory by default
          finalOutputPath = sourceDirectory || await window.electronAPI.getDefaultOutputPath(firstImagePath);
        }
      }

      // Create output directory if using Electron
      if (isElectron && finalOutputPath && window.electronAPI) {
        await window.electronAPI.createDirectory(finalOutputPath);
      }

      const resizedBlobs: Blob[] = [];
      const fileNames: string[] = [];
      const timestamp = getTimestamp();
      
      for (let i = 0; i < imageFiles.length; i++) {
        const imageFile = imageFiles[i];
        
        let resizedBlob: Blob;
        
        if (params.useTargetAspectRatio) {
          const selectedRatio = ASPECT_RATIOS.find(ar => ar.value === params.aspectRatio);
          if (!selectedRatio) continue;

          const resizeDims = calculateDimensionsFromMegapixels(
            params.targetMegapixels,
            imageFile.originalAspectRatio,
            params.useDivisibleBy ? params.divisibleBy : 1,
            params.useDivisibleBy,
            params.roundingDirection
          );

          const cropDims = calculateCropDimensions(
            resizeDims.width,
            resizeDims.height,
            selectedRatio.ratio
          );

          resizedBlob = await resizeAndCropImage(
            imageFile.file,
            resizeDims.width,
            resizeDims.height,
            cropDims.cropWidth,
            cropDims.cropHeight,
            cropDims.cropX,
            cropDims.cropY,
            0.92
          );
        } else {
          const resizeDims = calculateDimensionsFromMegapixels(
            params.targetMegapixels,
            imageFile.originalAspectRatio,
            params.useDivisibleBy ? params.divisibleBy : 1,
            params.useDivisibleBy,
            params.roundingDirection
          );

          resizedBlob = await resizeImage(
            imageFile.file,
            resizeDims.width,
            resizeDims.height,
            0.92
          );
        }
        
        resizedBlobs.push(resizedBlob);
        
        // Generate filename with timestamp
        const originalName = imageFile.file.name;
        const nameWithoutExt = originalName.replace(/\.[^/.]+$/, '');
        const ext = originalName.split('.').pop();
        
        const fileName = params.useTargetAspectRatio
          ? `${nameWithoutExt}_${params.targetMegapixels}MP_${params.aspectRatio.replace(':', 'x')}_${timestamp}.${ext}`
          : `${nameWithoutExt}_${params.targetMegapixels}MP_${timestamp}.${ext}`;
        
        fileNames.push(fileName);
        
        setProgress(((i + 1) / imageFiles.length) * 100);
      }

      // Save files - use Electron API if available, otherwise fallback to browser download
      if (isElectron && finalOutputPath && window.electronAPI) {
        // Save using Electron file system
        for (let i = 0; i < resizedBlobs.length; i++) {
          const blob = resizedBlobs[i];
          const reader = new FileReader();
          
          await new Promise((resolve, reject) => {
            reader.onloadend = async () => {
              try {
                const base64Data = reader.result as string;
                const result = await window.electronAPI!.saveImage(
                  base64Data,
                  fileNames[i],
                  finalOutputPath
                );
                
                if (!result.success) {
                  throw new Error(result.error || 'Failed to save image');
                }
                resolve(result);
              } catch (error) {
                reject(error);
              }
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });
        }
        
        toast.success(`Successfully saved ${resizedBlobs.length} images to ${finalOutputPath}!`);
      } else {
        // Fallback to browser download
        console.warn('Electron mode not detected, falling back to browser downloads');
        resizedBlobs.forEach((blob, index) => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = fileNames[index];
          a.click();
          URL.revokeObjectURL(url);
        });
        
        toast.success(`Successfully resized ${resizedBlobs.length} images!`);
      }
    } catch (error) {
      console.error('Batch resize error:', error);
      toast.error('Error during batch resize');
    } finally {
      setIsProcessing(false);
      setProgress(0);
    }
  };

  return (
    <div className="space-y-8">
      {/* Debug info - remove in production */}
      {process.env.NODE_ENV === 'development' && (
        <div className="text-xs text-muted-foreground p-2 bg-muted rounded">
          Mode: {isElectron ? 'Electron' : 'Browser'} | 
          API Available: {window.electronAPI ? 'Yes' : 'No'}
        </div>
      )}

      {isElectron ? (
        <>
          <div className="flex gap-4">
            <Button
              onClick={handleElectronFileSelect}
              disabled={isProcessing}
              className="flex-1 h-32 text-lg gradient-primary shadow-glow transition-smooth hover:shadow-glow hover:scale-[1.02]"
            >
              <FolderOpen className="w-8 h-8 mr-3" />
              Select Images
            </Button>
          </div>
        </>
      ) : (
        <FileUpload onFilesSelected={handleFilesSelected} disabled={isProcessing} />
      )}

      <ImagePreview images={imageFiles} onRemove={handleRemoveImage} />

      <div className="grid lg:grid-cols-2 gap-8">
        <ParameterControls params={params} onParamsChange={updateParams} />
        <DimensionsDisplay dimensions={dimensions} params={params} />
      </div>

      {imageFiles.length > 0 && (
        <div className="space-y-4">
          {isProcessing && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Processing images...</span>
                <span className="text-foreground font-medium">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}

          <Button
            onClick={handleBatchResize}
            disabled={isProcessing}
            className="w-full h-14 text-lg gradient-primary shadow-glow transition-smooth hover:shadow-glow hover:scale-[1.02]"
          >
            {isProcessing ? (
              <>
                <Zap className="w-5 h-5 mr-2 animate-pulse" />
                Processing {Math.round(progress)}%
              </>
            ) : (
              <>
                <Download className="w-5 h-5 mr-2" />
                Resize All Images ({imageFiles.length})
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};
