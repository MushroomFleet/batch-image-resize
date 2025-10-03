import { CalculatedDimensions } from '../types/resize.types';
import { ResizeParams } from '../types/resize.types';
import { Card } from './ui/card';
import { Maximize2, Grid3x3, Activity, Info } from 'lucide-react';

interface DimensionsDisplayProps {
  dimensions: CalculatedDimensions;
  params?: ResizeParams;
}

export const DimensionsDisplay = ({ dimensions, params }: DimensionsDisplayProps) => {
  const showVariableMode = params && !params.useTargetAspectRatio;
  
  return (
    <Card className="p-6 gradient-card shadow-card">
      <h3 className="text-lg font-semibold text-foreground mb-6">Output Dimensions</h3>
      
      {showVariableMode ? (
        <div className="grid gap-4">
          <div className="flex items-start gap-4 p-4 rounded-lg bg-primary/10 border border-primary/20">
            <div className="p-2 rounded-lg bg-primary/20">
              <Info className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Output Mode</p>
              <p className="text-lg font-semibold text-foreground mt-1">
                Variable by Input
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Each image maintains its original aspect ratio
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-lg bg-background/50">
            <div className="p-2 rounded-lg bg-secondary">
              <Activity className="w-5 h-5 text-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Target Megapixels</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                {dimensions.megapixels.toFixed(2)} MP
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          <div className="flex items-start gap-4 p-4 rounded-lg bg-primary/10 border border-primary/20">
            <div className="p-2 rounded-lg bg-primary/20">
              <Maximize2 className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Dimensions</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                {dimensions.width} × {dimensions.height}
              </p>
              {params && (
                <p className="text-xs text-muted-foreground mt-2">
                  All images will be cropped to {params.aspectRatio}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-lg bg-background/50">
            <div className="p-2 rounded-lg bg-secondary">
              <Activity className="w-5 h-5 text-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Megapixels</p>
              <p className="text-xl font-semibold text-foreground mt-1">
                {dimensions.megapixels.toFixed(2)} MP
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-lg bg-background/50">
            <div className="p-2 rounded-lg bg-secondary">
              <Grid3x3 className="w-5 h-5 text-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Total Pixels</p>
              <p className="text-xl font-semibold text-foreground mt-1">
                {dimensions.totalPixels.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};
