/**
 * AspectRatio Component
 * Maintain aspect ratios for content
 */

import React from 'react';

export interface AspectRatioProps {
  /** Aspect ratio (width/height) */
  ratio?: number | '16/9' | '4/3' | '1/1' | '21/9' | '3/2';
  /** Children elements */
  children: React.ReactNode;
  /** Custom className */
  className?: string;
}

const ratioMap: Record<string, number> = {
  '16/9': 16 / 9,
  '4/3': 4 / 3,
  '1/1': 1,
  '21/9': 21 / 9,
  '3/2': 3 / 2,
};

export const AspectRatio: React.FC<AspectRatioProps> = ({
  ratio = '16/9',
  children,
  className = '',
}) => {
  const numericRatio = typeof ratio === 'number' ? ratio : ratioMap[ratio];
  const paddingTop = `${(1 / numericRatio) * 100}%`;

  return (
    <div className={`relative w-full ${className}`} style={{ paddingTop }}>
      <div className="absolute inset-0">{children}</div>
    </div>
  );
};

export default AspectRatio;
