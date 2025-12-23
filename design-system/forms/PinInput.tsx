/**
 * PinInput Component
 * OTP/PIN code input
 */

import React, { useState, useRef, useEffect } from 'react';

export interface PinInputProps {
  /** Number of digits */
  length?: number;
  /** Current value */
  value?: string;
  /** Default value */
  defaultValue?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Complete handler (all digits filled) */
  onComplete?: (value: string) => void;
  /** Input type */
  type?: 'numeric' | 'alphanumeric';
  /** Mask input (like password) */
  mask?: boolean;
  /** Whether input is disabled */
  disabled?: boolean;
  /** Whether input has error */
  error?: boolean;
  /** Error message */
  errorMessage?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Placeholder character */
  placeholder?: string;
  /** Auto focus first input */
  autoFocus?: boolean;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: { input: 'w-8 h-8 text-sm', gap: 'gap-1.5' },
  md: { input: 'w-10 h-10 text-base', gap: 'gap-2' },
  lg: { input: 'w-12 h-12 text-lg', gap: 'gap-3' },
};

export const PinInput: React.FC<PinInputProps> = ({
  length = 4,
  value,
  defaultValue = '',
  onChange,
  onComplete,
  type = 'numeric',
  mask = false,
  disabled = false,
  error = false,
  errorMessage,
  size = 'md',
  placeholder = '○',
  autoFocus = false,
  className = '',
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const currentValue = value !== undefined ? value : internalValue;
  const { input: inputSize, gap } = sizeMap[size];

  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [autoFocus]);

  const isValidInput = (char: string): boolean => {
    if (type === 'numeric') {
      return /^\d$/.test(char);
    }
    return /^[a-zA-Z0-9]$/.test(char);
  };

  const updateValue = (newValue: string) => {
    if (value === undefined) setInternalValue(newValue);
    onChange?.(newValue);
    
    if (newValue.length === length) {
      onComplete?.(newValue);
    }
  };

  const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    if (inputValue.length === 0) return;
    
    const lastChar = inputValue.slice(-1);
    if (!isValidInput(lastChar)) return;

    const chars = currentValue.split('');
    chars[index] = lastChar;
    const newValue = chars.join('').slice(0, length);
    
    updateValue(newValue);

    // Move to next input
    if (index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const chars = currentValue.split('');
      
      if (chars[index]) {
        chars[index] = '';
        updateValue(chars.join(''));
      } else if (index > 0) {
        chars[index - 1] = '';
        updateValue(chars.join(''));
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    const validChars = pastedData.split('').filter(isValidInput).slice(0, length);
    
    if (validChars.length > 0) {
      updateValue(validChars.join(''));
      inputRefs.current[Math.min(validChars.length, length - 1)]?.focus();
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.select();
  };

  return (
    <div className={className}>
      <div className={`flex ${gap}`}>
        {Array.from({ length }, (_, index) => (
          <input
            key={index}
            ref={(el) => { inputRefs.current[index] = el; }}
            type={mask ? 'password' : 'text'}
            inputMode={type === 'numeric' ? 'numeric' : 'text'}
            maxLength={1}
            value={currentValue[index] || ''}
            onChange={(e) => handleChange(index, e)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            onFocus={handleFocus}
            disabled={disabled}
            placeholder={placeholder}
            className={`${inputSize} text-center font-semibold border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
              error ? 'border-red-500 bg-red-50' : 'border-gray-300'
            } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}`}
          />
        ))}
      </div>
      {errorMessage && <p className="mt-2 text-sm text-red-500">{errorMessage}</p>}
    </div>
  );
};

export default PinInput;
