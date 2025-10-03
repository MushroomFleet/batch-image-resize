import { X } from 'lucide-react';
import { ImageFile } from '../types/resize.types';
import { Button } from './ui/button';

interface ImagePreviewProps {
  images: ImageFile[];
  onRemove: (id: string) => void;
}

export const ImagePreview = ({ images, onRemove }: ImagePreviewProps) => {
  if (images.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          Selected Images ({images.length})
        </h3>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {images.map((img) => (
          <div
            key={img.id}
            className="relative group rounded-lg overflow-hidden bg-card shadow-card aspect-square"
          >
            <img
              src={img.preview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
              <div className="text-center text-xs text-white px-2">
                <p className="font-medium">{img.originalWidth} × {img.originalHeight}</p>
                <p className="text-white/70 mt-1">
                  {(img.file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-smooth"
              onClick={() => onRemove(img.id)}
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};
