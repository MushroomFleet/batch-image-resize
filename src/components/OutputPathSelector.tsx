import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Folder } from 'lucide-react';
import { toast } from 'sonner';

interface OutputPathSelectorProps {
  outputPath: string;
  onOutputPathChange: (path: string) => void;
  disabled?: boolean;
}

export const OutputPathSelector = ({
  outputPath,
  onOutputPathChange,
  disabled = false,
}: OutputPathSelectorProps) => {
  const [isSelecting, setIsSelecting] = useState(false);

  const handleBrowse = async () => {
    if (!window.electronAPI) {
      toast.error('File system access not available in browser mode');
      return;
    }

    setIsSelecting(true);
    try {
      const result = await window.electronAPI.openDirectory();
      
      if (!result.canceled && result.path) {
        onOutputPathChange(result.path);
        toast.success('Output folder selected');
      }
    } catch (error) {
      console.error('Error selecting directory:', error);
      toast.error('Failed to select directory');
    } finally {
      setIsSelecting(false);
    }
  };

  return (
    <Card className="p-6 space-y-4">
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Output Location</h3>
        <p className="text-sm text-muted-foreground">
          Choose where to save resized images. By default, a "RESIZED" folder will be created at the source image location.
        </p>
      </div>

      <div className="space-y-3">
        <div className="flex gap-2">
          <div className="flex-1 px-4 py-2 rounded-md border border-input bg-background text-sm break-all">
            {outputPath || 'No path selected - will use default RESIZED folder'}
          </div>
          <Button
            onClick={handleBrowse}
            disabled={disabled || isSelecting}
            variant="outline"
            size="default"
            className="shrink-0"
          >
            <Folder className="w-4 h-4 mr-2" />
            Browse
          </Button>
        </div>
        
        <p className="text-xs text-muted-foreground">
          💡 Tip: Leave empty to automatically create a "RESIZED" folder next to your source images
        </p>
      </div>
    </Card>
  );
};
