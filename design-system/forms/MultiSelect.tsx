/**
 * MultiSelect Component
 * Multi-selection dropdown
 */

import React, { useState, useRef, useEffect } from 'react';

export interface MultiSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface MultiSelectProps {
  /** Options to display */
  options: MultiSelectOption[];
  /** Selected values */
  value?: string[];
  /** Default values */
  defaultValue?: string[];
  /** Change handler */
  onChange?: (values: string[]) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Whether select is disabled */
  disabled?: boolean;
  /** Whether select is searchable */
  searchable?: boolean;
  /** Maximum selections */
  max?: number;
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
  sm: { container: 'min-h-8 text-sm px-2', chip: 'text-xs px-1.5 py-0.5' },
  md: { container: 'min-h-10 text-base px-3', chip: 'text-sm px-2 py-0.5' },
  lg: { container: 'min-h-12 text-lg px-4', chip: 'text-base px-2 py-1' },
};

export const MultiSelect: React.FC<MultiSelectProps> = ({
  options,
  value,
  defaultValue = [],
  onChange,
  placeholder = 'Select options',
  disabled = false,
  searchable = false,
  max,
  label,
  error,
  size = 'md',
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentValues = value !== undefined ? value : internalValue;
  const { container, chip } = sizeMap[size];

  const selectedOptions = options.filter((opt) => currentValues.includes(opt.value));
  const filteredOptions = searchable
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : options;

  const toggleValue = (val: string) => {
    let newValues: string[];
    
    if (currentValues.includes(val)) {
      newValues = currentValues.filter((v) => v !== val);
    } else {
      if (max && currentValues.length >= max) return;
      newValues = [...currentValues, val];
    }
    
    if (value === undefined) setInternalValue(newValues);
    onChange?.(newValues);
  };

  const removeValue = (val: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newValues = currentValues.filter((v) => v !== val);
    if (value === undefined) setInternalValue(newValues);
    onChange?.(newValues);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      
      <div
        onClick={() => {
          if (!disabled) {
            setIsOpen(true);
            if (searchable) inputRef.current?.focus();
          }
        }}
        className={`flex flex-wrap items-center gap-1.5 py-1.5 ${container} border rounded-lg bg-white cursor-pointer ${
          isOpen ? 'ring-2 ring-blue-500 border-transparent' : error ? 'border-red-500' : 'border-gray-300'
        } ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}`}
      >
        {selectedOptions.map((opt) => (
          <span
            key={opt.value}
            className={`inline-flex items-center gap-1 ${chip} bg-blue-100 text-blue-700 rounded`}
          >
            {opt.label}
            {!disabled && (
              <button
                type="button"
                onClick={(e) => removeValue(opt.value, e)}
                className="hover:text-blue-900"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </span>
        ))}
        
        {searchable && isOpen ? (
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={selectedOptions.length === 0 ? placeholder : ''}
            className="flex-1 min-w-20 outline-none bg-transparent"
            onClick={(e) => e.stopPropagation()}
          />
        ) : selectedOptions.length === 0 ? (
          <span className="text-gray-400">{placeholder}</span>
        ) : null}

        <svg
          className={`w-4 h-4 text-gray-400 ml-auto transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {isOpen && (
        <ul className="absolute z-50 w-full mt-1 max-h-60 overflow-auto bg-white border border-gray-200 rounded-lg shadow-lg py-1">
          {filteredOptions.length === 0 ? (
            <li className="px-3 py-2 text-gray-500 text-center">No options found</li>
          ) : (
            filteredOptions.map((option) => {
              const isSelected = currentValues.includes(option.value);
              const isDisabled = option.disabled || (max && currentValues.length >= max && !isSelected);
              
              return (
                <li
                  key={option.value}
                  onClick={() => !isDisabled && toggleValue(option.value)}
                  className={`px-3 py-2 cursor-pointer flex items-center gap-2 ${
                    isDisabled ? 'text-gray-400 cursor-not-allowed' : 'hover:bg-gray-100'
                  }`}
                >
                  <div
                    className={`w-4 h-4 border rounded flex items-center justify-center ${
                      isSelected ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
                    }`}
                  >
                    {isSelected && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  {option.label}
                </li>
              );
            })
          )}
        </ul>
      )}

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      {max && (
        <p className="mt-1 text-xs text-gray-500">
          {currentValues.length}/{max} selected
        </p>
      )}
    </div>
  );
};

export default MultiSelect;
