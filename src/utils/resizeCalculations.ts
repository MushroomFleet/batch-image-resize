import { AspectRatio, CalculatedDimensions, ResizeParams } from '../types/resize.types';

export const ASPECT_RATIOS: AspectRatio[] = [
  { label: '1:1 (Square)', value: '1:1', ratio: 1 },
  { label: '4:3 (Standard)', value: '4:3', ratio: 4/3 },
  { label: '3:2 (Classic 35mm)', value: '3:2', ratio: 3/2 },
  { label: '16:9 (Widescreen)', value: '16:9', ratio: 16/9 },
  { label: '21:9 (Ultrawide)', value: '21:9', ratio: 21/9 },
  { label: '5:4 (Monitor)', value: '5:4', ratio: 5/4 },
  { label: '16:10 (Widescreen)', value: '16:10', ratio: 16/10 },
  { label: '9:16 (Portrait)', value: '9:16', ratio: 9/16 },
  { label: '2:3 (Portrait)', value: '2:3', ratio: 2/3 },
];

export function roundToMultiple(
  value: number,
  multiple: number,
  direction: 'up' | 'down'
): number {
  if (multiple <= 0) return Math.round(value);
  
  if (direction === 'up') {
    return Math.ceil(value / multiple) * multiple;
  } else {
    return Math.floor(value / multiple) * multiple;
  }
}

export function calculateDimensionsFromMegapixels(
  targetMegapixels: number,
  aspectRatio: number,
  divisibleBy: number = 1,
  useDivisibleBy: boolean = false,
  roundingDirection: 'up' | 'down' = 'up'
): CalculatedDimensions {
  const totalPixels = targetMegapixels * 1000000;
  
  let calculatedWidth: number;
  let calculatedHeight: number;

  if (aspectRatio === 1) {
    calculatedWidth = Math.sqrt(totalPixels);
    calculatedHeight = calculatedWidth;
  } else if (aspectRatio > 1) {
    calculatedHeight = Math.sqrt(totalPixels / aspectRatio);
    calculatedWidth = calculatedHeight * aspectRatio;
  } else {
    calculatedWidth = Math.sqrt(totalPixels * aspectRatio);
    calculatedHeight = calculatedWidth / aspectRatio;
  }

  let finalWidth: number;
  let finalHeight: number;

  if (useDivisibleBy && divisibleBy > 0) {
    finalWidth = roundToMultiple(calculatedWidth, divisibleBy, roundingDirection);
    finalHeight = roundToMultiple(calculatedHeight, divisibleBy, roundingDirection);
  } else {
    finalWidth = Math.round(calculatedWidth);
    finalHeight = Math.round(calculatedHeight);
  }

  const actualTotalPixels = finalWidth * finalHeight;
  const actualMegapixels = actualTotalPixels / 1000000;

  return {
    width: finalWidth,
    height: finalHeight,
    totalPixels: actualTotalPixels,
    megapixels: actualMegapixels,
  };
}

export function calculateCropDimensions(
  resizedWidth: number,
  resizedHeight: number,
  targetAspectRatio: number
): { cropX: number; cropY: number; cropWidth: number; cropHeight: number } {
  const currentAspectRatio = resizedWidth / resizedHeight;
  
  let cropWidth: number;
  let cropHeight: number;

  if (Math.abs(currentAspectRatio - targetAspectRatio) < 0.01) {
    return {
      cropX: 0,
      cropY: 0,
      cropWidth: resizedWidth,
      cropHeight: resizedHeight,
    };
  }

  if (targetAspectRatio > currentAspectRatio) {
    cropWidth = resizedWidth;
    cropHeight = resizedWidth / targetAspectRatio;
  } else {
    cropHeight = resizedHeight;
    cropWidth = resizedHeight * targetAspectRatio;
  }

  const cropX = (resizedWidth - cropWidth) / 2;
  const cropY = (resizedHeight - cropHeight) / 2;

  return {
    cropX,
    cropY,
    cropWidth,
    cropHeight,
  };
}

export function calculateDimensions(
  params: ResizeParams
): CalculatedDimensions {
  const { targetMegapixels, aspectRatio, divisibleBy, useDivisibleBy, roundingDirection, useTargetAspectRatio } = params;
  
  if (!useTargetAspectRatio) {
    return {
      width: 0,
      height: 0,
      totalPixels: 0,
      megapixels: targetMegapixels,
    };
  }

  const selectedRatio = ASPECT_RATIOS.find(ar => ar.value === aspectRatio);
  if (!selectedRatio) {
    throw new Error(`Invalid aspect ratio: ${aspectRatio}`);
  }

  return calculateDimensionsFromMegapixels(
    targetMegapixels,
    selectedRatio.ratio,
    divisibleBy,
    useDivisibleBy,
    roundingDirection
  );
}

export function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };

    img.src = url;
  });
}

export function detectAspectRatio(width: number, height: number): string {
  const ratio = width / height;
  const tolerance = 0.01;

  for (const ar of ASPECT_RATIOS) {
    if (Math.abs(ar.ratio - ratio) < tolerance) {
      return ar.value;
    }
  }

  return 'custom';
}
