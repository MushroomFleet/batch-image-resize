import { ResizeInterface } from '../components/ResizeInterface';
import { Image as ImageIcon } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <header className="text-center mb-12 space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-xl gradient-primary shadow-glow">
              <ImageIcon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Batch Image Resizer
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional megapixel-based image resizing with automatic aspect ratio preservation.
            Perfect for maintaining consistent quality across mixed input sizes.
          </p>
        </header>

        <ResizeInterface />

        <footer className="mt-16 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>
            Resize images based on megapixel targets with automatic dimension calculation.
            All processing happens in your browser - your images never leave your device.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
