/**
 * Slider Component
 * Range slider input
 */

import React, { useState } from 'react';

export interface SliderProps {
  /** Current value */
  value?: number;
  /** Default value */
  defaultValue?: number;
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step increment */
  step?: number;
  /** Change handler */
  onChange?: (value: number) => void;
  /** Whether slider is disabled */
  disabled?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Color variant */
  color?: 'blue' | 'green' | 'red' | 'purple';
  /** Show value label */
  showValue?: boolean;
  /** Label text */
  label?: string;
  /** Show min/max markers */
  showMarkers?: boolean;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: { track: 'h-1', thumb: 'w-3 h-3' },
  md: { track: 'h-2', thumb: 'w-4 h-4' },
  lg: { track: 'h-3', thumb: 'w-5 h-5' },
};

const colorMap = {
  blue: 'bg-blue-600',
  green: 'bg-green-600',
  red: 'bg-red-600',
  purple: 'bg-purple-600',
};

export const Slider: React.FC<SliderProps> = ({
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  disabled = false,
  size = 'md',
  color = 'blue',
  showValue = false,
  label,
  showMarkers = false,
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;
  const percentage = ((currentValue - min) / (max - min)) * 100;
  const { track, thumb } = sizeMap[size];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="flex justify-between mb-2">
          {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
          {showValue && <span className="text-sm text-gray-500">{currentValue}</span>}
        </div>
      )}
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={currentValue}
          onChange={handleChange}
          disabled={disabled}
          className={`w-full appearance-none cursor-pointer ${track} bg-gray-200 rounded-full ${
            disabled ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          style={{
            background: `linear-gradient(to right, ${disabled ? '#9ca3af' : colorMap[color].replace('bg-', '#').replace('-600', '')} ${percentage}%, #e5e7eb ${percentage}%)`,
          }}
        />
      </div>
      {showMarkers && (
        <div className="flex justify-between mt-1 text-xs text-gray-500">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      )}
    </div>
  );
};

export interface RangeSliderProps extends Omit<SliderProps, 'value' | 'defaultValue' | 'onChange'> {
  /** Current range value [min, max] */
  value?: [number, number];
  /** Default range value */
  defaultValue?: [number, number];
  /** Change handler */
  onChange?: (value: [number, number]) => void;
}

export const RangeSlider: React.FC<RangeSliderProps> = ({
  value,
  defaultValue = [25, 75],
  min = 0,
  max = 100,
  step = 1,
  onChange,
  disabled = false,
  size = 'md',
  color = 'blue',
  showValue = false,
  label,
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;
  const minPercent = ((currentValue[0] - min) / (max - min)) * 100;
  const maxPercent = ((currentValue[1] - min) / (max - min)) * 100;
  const { track } = sizeMap[size];

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMin = Math.min(Number(e.target.value), currentValue[1] - step);
    const newValue: [number, number] = [newMin, currentValue[1]];
    if (value === undefined) setInternalValue(newValue);
    onChange?.(newValue);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMax = Math.max(Number(e.target.value), currentValue[0] + step);
    const newValue: [number, number] = [currentValue[0], newMax];
    if (value === undefined) setInternalValue(newValue);
    onChange?.(newValue);
  };

  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) && (
        <div className="flex justify-between mb-2">
          {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
          {showValue && (
            <span className="text-sm text-gray-500">
              {currentValue[0]} - {currentValue[1]}
            </span>
          )}
        </div>
      )}
      <div className="relative">
        <div className={`absolute w-full ${track} bg-gray-200 rounded-full`} />
        <div
          className={`absolute ${track} ${colorMap[color]} rounded-full`}
          style={{ left: `${minPercent}%`, width: `${maxPercent - minPercent}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={currentValue[0]}
          onChange={handleMinChange}
          disabled={disabled}
          className={`absolute w-full appearance-none bg-transparent cursor-pointer ${track} ${
            disabled ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={currentValue[1]}
          onChange={handleMaxChange}
          disabled={disabled}
          className={`absolute w-full appearance-none bg-transparent cursor-pointer ${track} ${
            disabled ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        />
      </div>
    </div>
  );
};

export default Slider;
