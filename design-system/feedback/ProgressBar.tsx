/**
 * ProgressBar Component
 * Linear progress indicator
 */

import React from 'react';

export interface ProgressBarProps {
  /** Progress value (0-100) */
  value: number;
  /** Maximum value */
  max?: number;
  /** Size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Color variant */
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  /** Whether to show label */
  showLabel?: boolean;
  /** Custom label */
  label?: string;
  /** Whether progress is indeterminate */
  indeterminate?: boolean;
  /** Whether to animate progress */
  animated?: boolean;
  /** Whether to show stripes */
  striped?: boolean;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  xs: 'h-1',
  sm: 'h-2',
  md: 'h-3',
  lg: 'h-4',
};

const colorMap = {
  default: 'bg-blue-600',
  success: 'bg-green-600',
  warning: 'bg-yellow-600',
  danger: 'bg-red-600',
  info: 'bg-cyan-600',
};

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  size = 'md',
  variant = 'default',
  showLabel = false,
  label,
  indeterminate = false,
  animated = false,
  striped = false,
  className = '',
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  const sizeClass = sizeMap[size];
  const colorClass = colorMap[variant];

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between mb-1 text-sm">
          <span className="text-gray-700">{label || 'Progress'}</span>
          <span className="text-gray-500">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${sizeClass}`}>
        <div
          className={`${sizeClass} ${colorClass} rounded-full transition-all duration-300 ${
            indeterminate ? 'animate-indeterminate' : ''
          } ${striped ? 'bg-stripes' : ''} ${animated && striped ? 'animate-stripes' : ''}`}
          style={{ width: indeterminate ? '100%' : `${percentage}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
