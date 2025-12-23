/**
 * Rating Component
 * Interactive star rating input and display
 */

import React, { useState } from 'react';

export interface RatingProps {
  /** Current rating value */
  value?: number;
  /** Maximum rating (number of stars) */
  max?: number;
  /** Size of stars */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Whether rating is readonly */
  readOnly?: boolean;
  /** Whether to allow half-star ratings */
  precision?: 0.5 | 1;
  /** Change handler */
  onChange?: (value: number) => void;
  /** Custom empty star color */
  emptyColor?: string;
  /** Custom filled star color */
  filledColor?: string;
  /** Show numeric value */
  showValue?: boolean;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-10 h-10',
};

const StarIcon: React.FC<{ filled: number; size: string; emptyColor: string; filledColor: string }> = ({
  filled,
  size,
  emptyColor,
  filledColor,
}) => {
  return (
    <svg
      className={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`star-gradient-${filled}`}>
          <stop offset={`${filled * 100}%`} stopColor={filledColor} />
          <stop offset={`${filled * 100}%`} stopColor={emptyColor} />
        </linearGradient>
      </defs>
      <path
        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
        fill={`url(#star-gradient-${filled})`}
        stroke={filledColor}
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const Rating: React.FC<RatingProps> = ({
  value = 0,
  max = 5,
  size = 'md',
  readOnly = false,
  precision = 1,
  onChange,
  emptyColor = '#374151',
  filledColor = '#fbbf24',
  showValue = false,
  className = '',
}) => {
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const displayValue = hoverValue !== null ? hoverValue : value;

  const handleClick = (index: number) => {
    if (readOnly || !onChange) return;
    const newValue = index + 1;
    onChange(newValue);
  };

  const handleMouseMove = (index: number, event: React.MouseEvent<HTMLButtonElement>) => {
    if (readOnly || !onChange) return;
    
    if (precision === 0.5) {
      const rect = event.currentTarget.getBoundingClientRect();
      const percent = (event.clientX - rect.left) / rect.width;
      const newValue = index + (percent > 0.5 ? 1 : 0.5);
      setHoverValue(newValue);
    } else {
      setHoverValue(index + 1);
    }
  };

  const handleMouseLeave = () => {
    setHoverValue(null);
  };

  const getStarFill = (index: number): number => {
    const starValue = index + 1;
    if (displayValue >= starValue) return 1;
    if (displayValue > index && displayValue < starValue) {
      return displayValue - index;
    }
    return 0;
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-1">
        {Array.from({ length: max }).map((_, index) => (
          <button
            key={index}
            type="button"
            className={`${
              readOnly ? 'cursor-default' : 'cursor-pointer hover:scale-110'
            } transition-transform focus:outline-none focus:ring-2 focus:ring-amber-500 rounded`}
            onClick={() => handleClick(index)}
            onMouseMove={(e) => handleMouseMove(index, e)}
            onMouseLeave={handleMouseLeave}
            disabled={readOnly}
            aria-label={`Rate ${index + 1} out of ${max}`}
          >
            <StarIcon
              filled={getStarFill(index)}
              size={sizeMap[size]}
              emptyColor={emptyColor}
              filledColor={filledColor}
            />
          </button>
        ))}
      </div>
      {showValue && (
        <span className="text-sm text-gray-400 font-medium">
          {displayValue.toFixed(precision === 0.5 ? 1 : 0)} / {max}
        </span>
      )}
    </div>
  );
};

export default Rating;
