/**
 * Checkbox Component
 * Single checkbox with label
 */

import React from 'react';

export interface CheckboxProps {
  /** Checkbox label */
  label?: string;
  /** Whether checkbox is checked */
  checked?: boolean;
  /** Default checked state */
  defaultChecked?: boolean;
  /** Change handler */
  onChange?: (checked: boolean) => void;
  /** Whether checkbox is disabled */
  disabled?: boolean;
  /** Whether checkbox is indeterminate */
  indeterminate?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Error state */
  error?: boolean;
  /** Helper text */
  helperText?: string;
  /** Checkbox name */
  name?: string;
  /** Checkbox value */
  value?: string;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: { box: 'w-4 h-4', text: 'text-sm' },
  md: { box: 'w-5 h-5', text: 'text-base' },
  lg: { box: 'w-6 h-6', text: 'text-lg' },
};

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  indeterminate = false,
  size = 'md',
  error = false,
  helperText,
  name,
  value,
  className = '',
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const { box: boxSize, text: textSize } = sizeMap[size];

  React.useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <div className={className}>
      <label className={`inline-flex items-center gap-2 ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
        <div className="relative">
          <input
            ref={inputRef}
            type="checkbox"
            checked={checked}
            defaultChecked={defaultChecked}
            onChange={(e) => onChange?.(e.target.checked)}
            disabled={disabled}
            name={name}
            value={value}
            className={`${boxSize} rounded border-2 transition-colors appearance-none cursor-pointer ${
              error
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:ring-blue-500 checked:bg-blue-600 checked:border-blue-600'
            } focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed`}
          />
          {/* Checkmark */}
          <svg
            className={`absolute inset-0 ${boxSize} pointer-events-none text-white opacity-0 peer-checked:opacity-100`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            {indeterminate ? (
              <path strokeLinecap="round" d="M5 12h14" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            )}
          </svg>
        </div>
        {label && <span className={`${textSize} text-gray-700`}>{label}</span>}
      </label>
      {helperText && (
        <p className={`mt-1 text-sm ${error ? 'text-red-500' : 'text-gray-500'}`}>
          {helperText}
        </p>
      )}
    </div>
  );
};

export interface CheckboxGroupProps {
  /** Group label */
  label?: string;
  /** Checkbox options */
  options: Array<{ label: string; value: string; disabled?: boolean }>;
  /** Selected values */
  value?: string[];
  /** Change handler */
  onChange?: (value: string[]) => void;
  /** Orientation */
  orientation?: 'horizontal' | 'vertical';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Custom className */
  className?: string;
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  options,
  value = [],
  onChange,
  orientation = 'vertical',
  size = 'md',
  className = '',
}) => {
  const handleChange = (optionValue: string, checked: boolean) => {
    if (checked) {
      onChange?.([...value, optionValue]);
    } else {
      onChange?.(value.filter((v) => v !== optionValue));
    }
  };

  return (
    <div className={className}>
      {label && <div className="text-sm font-medium text-gray-700 mb-2">{label}</div>}
      <div className={`flex ${orientation === 'vertical' ? 'flex-col gap-2' : 'flex-row gap-4'}`}>
        {options.map((option) => (
          <Checkbox
            key={option.value}
            label={option.label}
            checked={value.includes(option.value)}
            onChange={(checked) => handleChange(option.value, checked)}
            disabled={option.disabled}
            size={size}
          />
        ))}
      </div>
    </div>
  );
};

export default Checkbox;
