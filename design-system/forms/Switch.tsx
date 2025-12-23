/**
 * Switch Component
 * Toggle switch
 */

import React from 'react';

export interface SwitchProps {
  /** Whether switch is checked/on */
  checked?: boolean;
  /** Default checked state */
  defaultChecked?: boolean;
  /** Change handler */
  onChange?: (checked: boolean) => void;
  /** Whether switch is disabled */
  disabled?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Label text */
  label?: string;
  /** Label position */
  labelPosition?: 'left' | 'right';
  /** Color when checked */
  color?: 'blue' | 'green' | 'red' | 'purple' | 'orange';
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: { track: 'w-8 h-4', thumb: 'w-3 h-3', translate: 'translate-x-4' },
  md: { track: 'w-11 h-6', thumb: 'w-5 h-5', translate: 'translate-x-5' },
  lg: { track: 'w-14 h-7', thumb: 'w-6 h-6', translate: 'translate-x-7' },
};

const colorMap = {
  blue: 'bg-blue-600',
  green: 'bg-green-600',
  red: 'bg-red-600',
  purple: 'bg-purple-600',
  orange: 'bg-orange-600',
};

export const Switch: React.FC<SwitchProps> = ({
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  size = 'md',
  label,
  labelPosition = 'right',
  color = 'blue',
  className = '',
}) => {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked || false);
  const isChecked = checked !== undefined ? checked : internalChecked;

  const handleChange = () => {
    if (disabled) return;
    const newValue = !isChecked;
    if (checked === undefined) {
      setInternalChecked(newValue);
    }
    onChange?.(newValue);
  };

  const { track, thumb, translate } = sizeMap[size];

  const switchElement = (
    <button
      type="button"
      role="switch"
      aria-checked={isChecked}
      disabled={disabled}
      onClick={handleChange}
      className={`relative inline-flex items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${track} ${
        isChecked ? colorMap[color] : 'bg-gray-300'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span
        className={`inline-block bg-white rounded-full shadow transform transition-transform ${thumb} ${
          isChecked ? translate : 'translate-x-0.5'
        }`}
      />
    </button>
  );

  if (!label) return <div className={className}>{switchElement}</div>;

  return (
    <label className={`inline-flex items-center gap-3 ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${className}`}>
      {labelPosition === 'left' && <span className="text-gray-700">{label}</span>}
      {switchElement}
      {labelPosition === 'right' && <span className="text-gray-700">{label}</span>}
    </label>
  );
};

export default Switch;
