/**
 * NumberInput Component
 * Numeric stepper input
 */

import React, { useState } from 'react';

export interface NumberInputProps {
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
  /** Whether input is disabled */
  disabled?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Label text */
  label?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Error state */
  error?: boolean;
  /** Error message */
  errorMessage?: string;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: { input: 'h-8 text-sm', button: 'w-8' },
  md: { input: 'h-10 text-base', button: 'w-10' },
  lg: { input: 'h-12 text-lg', button: 'w-12' },
};

export const NumberInput: React.FC<NumberInputProps> = ({
  value,
  defaultValue = 0,
  min,
  max,
  step = 1,
  onChange,
  disabled = false,
  size = 'md',
  label,
  placeholder = '0',
  error = false,
  errorMessage,
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;
  const { input: inputClass, button: buttonClass } = sizeMap[size];

  const updateValue = (newValue: number) => {
    let finalValue = newValue;
    if (min !== undefined) finalValue = Math.max(min, finalValue);
    if (max !== undefined) finalValue = Math.min(max, finalValue);
    
    if (value === undefined) setInternalValue(finalValue);
    onChange?.(finalValue);
  };

  const increment = () => updateValue(currentValue + step);
  const decrement = () => updateValue(currentValue - step);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseFloat(e.target.value);
    if (!isNaN(parsed)) updateValue(parsed);
  };

  const canDecrement = min === undefined || currentValue > min;
  const canIncrement = max === undefined || currentValue < max;

  return (
    <div className={className}>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <div className="flex">
        <button
          type="button"
          onClick={decrement}
          disabled={disabled || !canDecrement}
          className={`${buttonClass} ${inputClass} flex items-center justify-center border border-r-0 border-gray-300 rounded-l-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
        <input
          type="number"
          value={currentValue}
          onChange={handleInputChange}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          className={`flex-1 ${inputClass} text-center border-y border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed ${
            error ? 'border-red-500 focus:ring-red-500' : ''
          }`}
          style={{ MozAppearance: 'textfield' }}
        />
        <button
          type="button"
          onClick={increment}
          disabled={disabled || !canIncrement}
          className={`${buttonClass} ${inputClass} flex items-center justify-center border border-l-0 border-gray-300 rounded-r-lg bg-gray-50 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
      {errorMessage && <p className="mt-1 text-sm text-red-500">{errorMessage}</p>}
    </div>
  );
};

export default NumberInput;
