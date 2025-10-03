import { useState, useEffect } from 'react';
import { ResizeParams, CalculatedDimensions } from '../types/resize.types';
import { calculateDimensions } from '../utils/resizeCalculations';

export function useResizeCalculator(initialParams: ResizeParams) {
  const [params, setParams] = useState<ResizeParams>(initialParams);
  const [dimensions, setDimensions] = useState<CalculatedDimensions>({
    width: 0,
    height: 0,
    totalPixels: 0,
    megapixels: initialParams.targetMegapixels,
  });

  useEffect(() => {
    try {
      const calculated = calculateDimensions(params);
      setDimensions(calculated);
    } catch (error) {
      console.error('Calculation error:', error);
    }
  }, [params]);

  const updateParams = (updates: Partial<ResizeParams>) => {
    setParams(prev => ({ ...prev, ...updates }));
  };

  return {
    params,
    dimensions,
    updateParams,
  };
}
