export interface AspectRatio {
  label: string;
  value: string;
  ratio: number;
}

export interface ResizeParams {
  targetMegapixels: number;
  aspectRatio: string;
  useTargetAspectRatio: boolean;
  divisibleBy: number;
  useDivisibleBy: boolean;
  roundingDirection: 'up' | 'down';
}

export interface ImageResizeStrategy {
  originalWidth: number;
  originalHeight: number;
  originalAspectRatio: number;
  targetMegapixels: number;
  useTargetAspectRatio: boolean;
  targetAspectRatio?: number;
}

export interface CalculatedDimensions {
  width: number;
  height: number;
  totalPixels: number;
  megapixels: number;
}

export interface ImageFile {
  id: string;
  file: File;
  preview: string;
  originalWidth: number;
  originalHeight: number;
  originalAspectRatio: number;
  resizedBlob?: Blob;
  sourcePath?: string;
}
