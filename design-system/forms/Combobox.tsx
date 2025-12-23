/**
 * Combobox Component
 * Searchable select with autocomplete
 */

import React, { useState, useRef, useEffect } from 'react';

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  /** Options to display */
  options: ComboboxOption[];
  /** Selected value */
  value?: string;
  /** Default value */
  defaultValue?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Whether input is disabled */
  disabled?: boolean;
  /** Whether input is loading */
  loading?: boolean;
  /** Label text */
  label?: string;
  /** Error message */
  error?: string;
  /** Allow creating new options */
  allowCreate?: boolean;
  /** Create handler */
  onCreate?: (value: string) => void;
  /** Custom className */
  className?: string;
}

export const Combobox: React.FC<ComboboxProps> = ({
  options,
  value,
  defaultValue = '',
  onChange,
  placeholder = 'Select or search...',
  disabled = false,
  loading = false,
  label,
  error,
  allowCreate = false,
  onCreate,
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [inputValue, setInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const currentValue = value !== undefined ? value : internalValue;
  const selectedOption = options.find((opt) => opt.value === currentValue);

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(inputValue.toLowerCase())
  );

  const updateValue = (newValue: string) => {
    if (value === undefined) setInternalValue(newValue);
    onChange?.(newValue);
    setInputValue('');
    setIsOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setIsOpen(true);
    setHighlightedIndex(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.min(prev + 1, filteredOptions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredOptions[highlightedIndex]) {
        updateValue(filteredOptions[highlightedIndex].value);
      } else if (allowCreate && inputValue) {
        onCreate?.(inputValue);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={inputValue || (isOpen ? '' : selectedOption?.label || '')}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full h-10 px-3 pr-10 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            error ? 'border-red-500' : 'border-gray-300'
          } ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}`}
        />
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        >
          {loading ? (
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : (
            <svg className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <ul
          ref={listRef}
          className="absolute z-50 w-full mt-1 max-h-60 overflow-auto bg-white border border-gray-200 rounded-lg shadow-lg"
        >
          {filteredOptions.length === 0 ? (
            <li className="px-3 py-2 text-gray-500">
              {allowCreate && inputValue ? (
                <button
                  type="button"
                  onClick={() => {
                    onCreate?.(inputValue);
                    setInputValue('');
                    setIsOpen(false);
                  }}
                  className="w-full text-left text-blue-600 hover:text-blue-700"
                >
                  Create "{inputValue}"
                </button>
              ) : (
                'No results found'
              )}
            </li>
          ) : (
            filteredOptions.map((option, index) => (
              <li
                key={option.value}
                onClick={() => !option.disabled && updateValue(option.value)}
                className={`px-3 py-2 cursor-pointer ${
                  option.disabled ? 'text-gray-400 cursor-not-allowed' : 'hover:bg-gray-100'
                } ${highlightedIndex === index ? 'bg-gray-100' : ''} ${
                  currentValue === option.value ? 'text-blue-600 font-medium' : ''
                }`}
              >
                {option.label}
              </li>
            ))
          )}
        </ul>
      )}

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Combobox;
