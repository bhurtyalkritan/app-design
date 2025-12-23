/**
 * Heading Component
 * Typography heading levels
 */

import React from 'react';

export interface HeadingProps {
  /** Heading content */
  children: React.ReactNode;
  /** Heading level */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /** Visual size (overrides as) */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  /** Font weight */
  weight?: 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
  /** Text color */
  color?: 'default' | 'muted' | 'primary' | 'success' | 'warning' | 'danger';
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
  /** Truncate with ellipsis */
  truncate?: boolean;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '3xl': 'text-3xl',
  '4xl': 'text-4xl',
};

const levelSizeMap = {
  h1: 'text-4xl',
  h2: 'text-3xl',
  h3: 'text-2xl',
  h4: 'text-xl',
  h5: 'text-lg',
  h6: 'text-base',
};

const weightMap = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
  extrabold: 'font-extrabold',
};

const colorMap = {
  default: 'text-gray-900',
  muted: 'text-gray-500',
  primary: 'text-blue-600',
  success: 'text-green-600',
  warning: 'text-yellow-600',
  danger: 'text-red-600',
};

const alignMap = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

export const Heading: React.FC<HeadingProps> = ({
  children,
  as = 'h2',
  size,
  weight = 'bold',
  color = 'default',
  align = 'left',
  truncate = false,
  className = '',
}) => {
  const Tag = as;
  const sizeClass = size ? sizeMap[size] : levelSizeMap[as];

  return (
    <Tag
      className={`${sizeClass} ${weightMap[weight]} ${colorMap[color]} ${alignMap[align]} ${
        truncate ? 'truncate' : ''
      } ${className}`}
    >
      {children}
    </Tag>
  );
};

export default Heading;
