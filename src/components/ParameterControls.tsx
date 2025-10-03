import { ResizeParams } from '../types/resize.types';
import { ASPECT_RATIOS } from '../utils/resizeCalculations';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Card } from './ui/card';

interface ParameterControlsProps {
  params: ResizeParams;
  onParamsChange: (updates: Partial<ResizeParams>) => void;
}

export const ParameterControls = ({ params, onParamsChange }: ParameterControlsProps) => {
  return (
    <Card className="p-6 gradient-card shadow-card">
      <h3 className="text-lg font-semibold text-foreground mb-6">Resize Parameters</h3>
      
      <div className="grid gap-6">
        <div className="space-y-2">
          <Label htmlFor="targetMegapixels" className="text-foreground">
            Target Megapixels
          </Label>
          <Input
            id="targetMegapixels"
            type="number"
            min="0.5"
            max="48"
            step="0.5"
            value={params.targetMegapixels}
            onChange={(e) => onParamsChange({ targetMegapixels: parseFloat(e.target.value) || 1 })}
            className="bg-background/50 border-border"
          />
          <div className="flex flex-wrap gap-2 mt-2">
            {[1, 2, 4, 8, 12, 16, 24].map((mp) => (
              <button
                key={mp}
                type="button"
                onClick={() => onParamsChange({ targetMegapixels: mp })}
                className={`px-3 py-1 text-xs rounded-md transition-colors ${
                  params.targetMegapixels === mp
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-background/50 border border-border text-muted-foreground hover:border-primary'
                }`}
              >
                {mp}MP
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Output size in megapixels (common: 8-16MP)
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="useTargetAspectRatio" className="text-foreground">
              Override Aspect Ratio
            </Label>
            <Switch
              id="useTargetAspectRatio"
              checked={params.useTargetAspectRatio}
              onCheckedChange={(checked) => onParamsChange({ useTargetAspectRatio: checked })}
            />
          </div>
          
          {!params.useTargetAspectRatio && (
            <p className="text-sm text-muted-foreground pl-6 border-l-2 border-primary/30">
              Each image will preserve its original aspect ratio
            </p>
          )}
          
          {params.useTargetAspectRatio && (
            <div className="space-y-2 pl-6 border-l-2 border-primary/30">
              <Label htmlFor="aspectRatio" className="text-foreground">
                Target Aspect Ratio
              </Label>
              <Select
                value={params.aspectRatio}
                onValueChange={(value) => onParamsChange({ aspectRatio: value })}
              >
                <SelectTrigger id="aspectRatio" className="bg-background/50 border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ASPECT_RATIOS.map((ratio) => (
                    <SelectItem key={ratio.value} value={ratio.value}>
                      {ratio.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Images will be resized then center-cropped to this ratio
              </p>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="useDivisibleBy" className="text-foreground">
              Use Divisible By Constraint
            </Label>
            <Switch
              id="useDivisibleBy"
              checked={params.useDivisibleBy}
              onCheckedChange={(checked) => onParamsChange({ useDivisibleBy: checked })}
            />
          </div>
          
          {params.useDivisibleBy && (
            <>
              <div className="space-y-2 pl-6 border-l-2 border-primary/30">
                <Label htmlFor="divisibleBy" className="text-foreground">
                  Divisible By
                </Label>
                <Select
                  value={params.divisibleBy.toString()}
                  onValueChange={(value) => onParamsChange({ divisibleBy: parseInt(value) })}
                >
                  <SelectTrigger id="divisibleBy" className="bg-background/50 border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2">2 (Basic)</SelectItem>
                    <SelectItem value="8">8 (Common)</SelectItem>
                    <SelectItem value="16">16 (H.264)</SelectItem>
                    <SelectItem value="32">32 (H.265/HEVC)</SelectItem>
                    <SelectItem value="64">64 (Advanced)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Ensures compatibility with video codecs
                </p>
              </div>

              <div className="space-y-2 pl-6 border-l-2 border-primary/30">
                <Label htmlFor="rounding" className="text-foreground">
                  Rounding Direction
                </Label>
                <Select
                  value={params.roundingDirection}
                  onValueChange={(value) => onParamsChange({ roundingDirection: value as 'up' | 'down' })}
                >
                  <SelectTrigger id="rounding" className="bg-background/50 border-border">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="up">Round Up (Larger)</SelectItem>
                    <SelectItem value="down">Round Down (Smaller)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}
        </div>
      </div>
    </Card>
  );
};
