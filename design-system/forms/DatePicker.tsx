/**
 * DatePicker Component
 * Date selection input with calendar popup
 */

import React, { useState, useRef, useEffect } from 'react';
import { Calendar } from './Calendar';

export interface DatePickerProps {
  /** Selected date */
  value?: Date;
  /** Default value */
  defaultValue?: Date;
  /** Change handler */
  onChange?: (date: Date | null) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Date format display */
  format?: string;
  /** Minimum date */
  minDate?: Date;
  /** Maximum date */
  maxDate?: Date;
  /** Whether input is disabled */
  disabled?: boolean;
  /** Whether input is clearable */
  clearable?: boolean;
  /** Label text */
  label?: string;
  /** Error message */
  error?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: 'h-8 text-sm px-2',
  md: 'h-10 text-base px-3',
  lg: 'h-12 text-lg px-4',
};

const formatDate = (date: Date, format: string = 'MM/dd/yyyy'): string => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  
  return format
    .replace('dd', day)
    .replace('MM', month)
    .replace('yyyy', String(year))
    .replace('yy', String(year).slice(-2));
};

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  defaultValue,
  onChange,
  placeholder = 'Select date',
  format = 'MM/dd/yyyy',
  minDate,
  maxDate,
  disabled = false,
  clearable = true,
  label,
  error,
  size = 'md',
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState<Date | undefined>(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentValue = value !== undefined ? value : internalValue;

  const handleSelect = (date: Date) => {
    if (value === undefined) setInternalValue(date);
    onChange?.(date);
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (value === undefined) setInternalValue(undefined);
    onChange?.(null);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      
      <div
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`flex items-center ${sizeMap[size]} border rounded-lg bg-white cursor-pointer ${
          error ? 'border-red-500' : 'border-gray-300 focus-within:border-blue-500'
        } ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}`}
      >
        <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span className={`flex-1 ${currentValue ? 'text-gray-900' : 'text-gray-400'}`}>
          {currentValue ? formatDate(currentValue, format) : placeholder}
        </span>
        {clearable && currentValue && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-1 shadow-lg">
          <Calendar
            value={currentValue}
            onChange={handleSelect}
            minDate={minDate}
            maxDate={maxDate}
            size={size === 'lg' ? 'lg' : size === 'sm' ? 'sm' : 'md'}
          />
        </div>
      )}

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default DatePicker;
