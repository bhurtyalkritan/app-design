/**
 * Radio Component
 * Radio button and group
 */

import React from 'react';

export interface RadioProps {
  /** Radio label */
  label?: string;
  /** Whether radio is checked */
  checked?: boolean;
  /** Change handler */
  onChange?: (checked: boolean) => void;
  /** Whether radio is disabled */
  disabled?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Radio name */
  name?: string;
  /** Radio value */
  value?: string;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: { box: 'w-4 h-4', dot: 'w-1.5 h-1.5', text: 'text-sm' },
  md: { box: 'w-5 h-5', dot: 'w-2 h-2', text: 'text-base' },
  lg: { box: 'w-6 h-6', dot: 'w-2.5 h-2.5', text: 'text-lg' },
};

export const Radio: React.FC<RadioProps> = ({
  label,
  checked,
  onChange,
  disabled = false,
  size = 'md',
  name,
  value,
  className = '',
}) => {
  const { box: boxSize, dot: dotSize, text: textSize } = sizeMap[size];

  return (
    <label className={`inline-flex items-center gap-2 ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} ${className}`}>
      <div className="relative">
        <input
          type="radio"
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked)}
          disabled={disabled}
          name={name}
          value={value}
          className={`${boxSize} rounded-full border-2 border-gray-300 transition-colors appearance-none cursor-pointer checked:border-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed`}
        />
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${dotSize} rounded-full bg-blue-600 transition-transform ${
            checked ? 'scale-100' : 'scale-0'
          }`}
        />
      </div>
      {label && <span className={`${textSize} text-gray-700`}>{label}</span>}
    </label>
  );
};

export interface RadioGroupProps {
  /** Group label */
  label?: string;
  /** Radio options */
  options: Array<{ label: string; value: string; disabled?: boolean }>;
  /** Selected value */
  value?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Orientation */
  orientation?: 'horizontal' | 'vertical';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Group name */
  name?: string;
  /** Custom className */
  className?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  options,
  value,
  onChange,
  orientation = 'vertical',
  size = 'md',
  name,
  className = '',
}) => {
  return (
    <div className={className} role="radiogroup">
      {label && <div className="text-sm font-medium text-gray-700 mb-2">{label}</div>}
      <div className={`flex ${orientation === 'vertical' ? 'flex-col gap-2' : 'flex-row gap-4'}`}>
        {options.map((option) => (
          <Radio
            key={option.value}
            label={option.label}
            checked={value === option.value}
            onChange={() => onChange?.(option.value)}
            disabled={option.disabled}
            size={size}
            name={name}
            value={option.value}
          />
        ))}
      </div>
    </div>
  );
};

export default Radio;
