/**
 * Chip Component
 * Labeled tags/chips
 */

import React from 'react';

export interface ChipProps {
  /** Chip label */
  label: string;
  /** Color variant */
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Whether chip is removable */
  removable?: boolean;
  /** Remove handler */
  onRemove?: () => void;
  /** Click handler */
  onClick?: () => void;
  /** Whether chip is selected */
  selected?: boolean;
  /** Whether chip is disabled */
  disabled?: boolean;
  /** Leading icon */
  icon?: React.ReactNode;
  /** Avatar image URL */
  avatar?: string;
  /** Custom className */
  className?: string;
}

const variantStyles = {
  default: 'bg-gray-100 text-gray-700 border-gray-200',
  primary: 'bg-blue-100 text-blue-700 border-blue-200',
  success: 'bg-green-100 text-green-700 border-green-200',
  warning: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  danger: 'bg-red-100 text-red-700 border-red-200',
  info: 'bg-cyan-100 text-cyan-700 border-cyan-200',
};

const selectedStyles = {
  default: 'bg-gray-700 text-white border-gray-700',
  primary: 'bg-blue-600 text-white border-blue-600',
  success: 'bg-green-600 text-white border-green-600',
  warning: 'bg-yellow-600 text-white border-yellow-600',
  danger: 'bg-red-600 text-white border-red-600',
  info: 'bg-cyan-600 text-white border-cyan-600',
};

const sizeMap = {
  sm: { container: 'h-6 text-xs px-2 gap-1', avatar: 'w-4 h-4', icon: 'w-3 h-3' },
  md: { container: 'h-8 text-sm px-3 gap-1.5', avatar: 'w-5 h-5', icon: 'w-4 h-4' },
  lg: { container: 'h-10 text-base px-4 gap-2', avatar: 'w-6 h-6', icon: 'w-5 h-5' },
};

export const Chip: React.FC<ChipProps> = ({
  label,
  variant = 'default',
  size = 'md',
  removable = false,
  onRemove,
  onClick,
  selected = false,
  disabled = false,
  icon,
  avatar,
  className = '',
}) => {
  const styles = selected ? selectedStyles[variant] : variantStyles[variant];
  const { container, avatar: avatarSize, icon: iconSize } = sizeMap[size];

  const isClickable = !!onClick && !disabled;

  return (
    <span
      onClick={isClickable ? onClick : undefined}
      className={`inline-flex items-center ${container} border rounded-full font-medium transition-colors ${styles} ${
        isClickable ? 'cursor-pointer hover:opacity-80' : ''
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {avatar && (
        <img
          src={avatar}
          alt=""
          className={`${avatarSize} rounded-full object-cover -ml-1`}
        />
      )}
      {icon && !avatar && (
        <span className={iconSize}>{icon}</span>
      )}
      <span>{label}</span>
      {removable && !disabled && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="ml-1 -mr-1 hover:opacity-70 transition-opacity"
        >
          <svg className={iconSize} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  );
};

export default Chip;
