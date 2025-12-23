/**
 * SearchInput Component
 * Search input with icon and clear button
 */

import React, { useState, useRef } from 'react';

export interface SearchInputProps {
  /** Current value */
  value?: string;
  /** Default value */
  defaultValue?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Submit handler (on Enter) */
  onSubmit?: (value: string) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Whether input is disabled */
  disabled?: boolean;
  /** Whether input is loading */
  loading?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Show clear button */
  showClear?: boolean;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: 'h-8 text-sm pl-8 pr-8',
  md: 'h-10 text-base pl-10 pr-10',
  lg: 'h-12 text-lg pl-12 pr-12',
};

const iconSizeMap = {
  sm: 'w-4 h-4 left-2',
  md: 'w-5 h-5 left-3',
  lg: 'w-6 h-6 left-3',
};

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  defaultValue = '',
  onChange,
  onSubmit,
  placeholder = 'Search...',
  disabled = false,
  loading = false,
  size = 'md',
  showClear = true,
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const inputRef = useRef<HTMLInputElement>(null);
  const currentValue = value !== undefined ? value : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (value === undefined) setInternalValue(newValue);
    onChange?.(newValue);
  };

  const handleClear = () => {
    if (value === undefined) setInternalValue('');
    onChange?.('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && onSubmit) {
      onSubmit(currentValue);
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Search icon or spinner */}
      <div className={`absolute top-1/2 -translate-y-1/2 ${iconSizeMap[size]} text-gray-400`}>
        {loading ? (
          <svg className="animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : (
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        )}
      </div>

      <input
        ref={inputRef}
        type="text"
        value={currentValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full ${sizeMap[size]} border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed`}
      />

      {/* Clear button */}
      {showClear && currentValue && !disabled && (
        <button
          type="button"
          onClick={handleClear}
          className={`absolute top-1/2 -translate-y-1/2 right-3 text-gray-400 hover:text-gray-600 transition-colors`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default SearchInput;
