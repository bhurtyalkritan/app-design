/**
 * Label Component
 * Form label with required indicator
 */

import React from 'react';

export interface LabelProps {
  /** Label text */
  children: React.ReactNode;
  /** Associated form field ID */
  htmlFor?: string;
  /** Whether field is required */
  required?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Label weight */
  weight?: 'normal' | 'medium' | 'semibold';
  /** Helper text */
  helper?: string;
  /** Tooltip content */
  tooltip?: string;
  /** Whether field is disabled */
  disabled?: boolean;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: { label: 'text-xs', helper: 'text-xs' },
  md: { label: 'text-sm', helper: 'text-xs' },
  lg: { label: 'text-base', helper: 'text-sm' },
};

const weightMap = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
};

export const Label: React.FC<LabelProps> = ({
  children,
  htmlFor,
  required = false,
  size = 'md',
  weight = 'medium',
  helper,
  tooltip,
  disabled = false,
  className = '',
}) => {
  const [showTooltip, setShowTooltip] = React.useState(false);
  const { label: labelSize, helper: helperSize } = sizeMap[size];

  return (
    <div className={`flex flex-col ${className}`}>
      <label
        htmlFor={htmlFor}
        className={`flex items-center gap-1 ${labelSize} ${weightMap[weight]} ${
          disabled ? 'text-gray-400' : 'text-gray-700'
        }`}
      >
        {children}
        {required && <span className="text-red-500">*</span>}
        {tooltip && (
          <span
            className="relative ml-1"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <svg
              className="w-4 h-4 text-gray-400 cursor-help"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {showTooltip && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded whitespace-nowrap z-50">
                {tooltip}
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
              </div>
            )}
          </span>
        )}
      </label>
      {helper && (
        <span className={`mt-0.5 ${helperSize} text-gray-500`}>{helper}</span>
      )}
    </div>
  );
};

export default Label;
