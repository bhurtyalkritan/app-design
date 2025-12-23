/**
 * TagInput Component
 * Input with tag chips
 */

import React, { useState, useRef } from 'react';

export interface TagInputProps {
  /** Current tags */
  value?: string[];
  /** Default tags */
  defaultValue?: string[];
  /** Change handler */
  onChange?: (tags: string[]) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Whether input is disabled */
  disabled?: boolean;
  /** Maximum number of tags */
  maxTags?: number;
  /** Whether to allow duplicates */
  allowDuplicates?: boolean;
  /** Validation function */
  validate?: (tag: string) => boolean;
  /** Label text */
  label?: string;
  /** Error message */
  error?: string;
  /** Custom className */
  className?: string;
}

export const TagInput: React.FC<TagInputProps> = ({
  value,
  defaultValue = [],
  onChange,
  placeholder = 'Add tag...',
  disabled = false,
  maxTags,
  allowDuplicates = false,
  validate,
  label,
  error,
  className = '',
}) => {
  const [internalTags, setInternalTags] = useState(defaultValue);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const currentTags = value !== undefined ? value : internalTags;

  const updateTags = (newTags: string[]) => {
    if (value === undefined) setInternalTags(newTags);
    onChange?.(newTags);
  };

  const addTag = (tag: string) => {
    const trimmedTag = tag.trim();
    if (!trimmedTag) return;
    if (maxTags && currentTags.length >= maxTags) return;
    if (!allowDuplicates && currentTags.includes(trimmedTag)) return;
    if (validate && !validate(trimmedTag)) return;

    updateTags([...currentTags, trimmedTag]);
    setInputValue('');
  };

  const removeTag = (index: number) => {
    updateTags(currentTags.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && currentTags.length > 0) {
      removeTag(currentTags.length - 1);
    }
  };

  const handleBlur = () => {
    if (inputValue) addTag(inputValue);
  };

  return (
    <div className={className}>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <div
        className={`flex flex-wrap gap-2 p-2 min-h-[42px] border rounded-lg bg-white cursor-text ${
          error ? 'border-red-500' : 'border-gray-300 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent'
        } ${disabled ? 'bg-gray-100 cursor-not-allowed' : ''}`}
        onClick={() => inputRef.current?.focus()}
      >
        {currentTags.map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm"
          >
            {tag}
            {!disabled && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeTag(index);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </span>
        ))}
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          placeholder={currentTags.length === 0 ? placeholder : ''}
          disabled={disabled || (maxTags !== undefined && currentTags.length >= maxTags)}
          className="flex-1 min-w-[120px] outline-none bg-transparent disabled:cursor-not-allowed"
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default TagInput;
