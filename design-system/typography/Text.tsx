/**
 * Text Component
 * Body text with variants
 */

import React from 'react';

export interface TextProps {
  /** Text content */
  children: React.ReactNode;
  /** HTML element */
  as?: 'p' | 'span' | 'div' | 'label';
  /** Text size */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Font weight */
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  /** Text color */
  color?: 'default' | 'muted' | 'subtle' | 'primary' | 'success' | 'warning' | 'danger';
  /** Text alignment */
  align?: 'left' | 'center' | 'right' | 'justify';
  /** Line height */
  leading?: 'none' | 'tight' | 'normal' | 'relaxed' | 'loose';
  /** Text transform */
  transform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  /** Truncate to lines */
  lineClamp?: number;
  /** Enable line-through */
  strikethrough?: boolean;
  /** Enable underline */
  underline?: boolean;
  /** Enable italic */
  italic?: boolean;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
};

const weightMap = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

const colorMap = {
  default: 'text-gray-900',
  muted: 'text-gray-600',
  subtle: 'text-gray-400',
  primary: 'text-blue-600',
  success: 'text-green-600',
  warning: 'text-yellow-600',
  danger: 'text-red-600',
};

const alignMap = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
  justify: 'text-justify',
};

const leadingMap = {
  none: 'leading-none',
  tight: 'leading-tight',
  normal: 'leading-normal',
  relaxed: 'leading-relaxed',
  loose: 'leading-loose',
};

const transformMap = {
  none: '',
  uppercase: 'uppercase',
  lowercase: 'lowercase',
  capitalize: 'capitalize',
};

export const Text: React.FC<TextProps> = ({
  children,
  as = 'p',
  size = 'md',
  weight = 'normal',
  color = 'default',
  align = 'left',
  leading = 'normal',
  transform = 'none',
  lineClamp,
  strikethrough = false,
  underline = false,
  italic = false,
  className = '',
}) => {
  const Tag = as;
  
  const lineClampClass = lineClamp
    ? `overflow-hidden`
    : '';

  return (
    <Tag
      className={`${sizeMap[size]} ${weightMap[weight]} ${colorMap[color]} ${alignMap[align]} ${leadingMap[leading]} ${transformMap[transform]} ${lineClampClass} ${
        strikethrough ? 'line-through' : ''
      } ${underline ? 'underline' : ''} ${italic ? 'italic' : ''} ${className}`}
      style={lineClamp ? {
        display: '-webkit-box',
        WebkitLineClamp: lineClamp,
        WebkitBoxOrient: 'vertical',
      } : undefined}
    >
      {children}
    </Tag>
  );
};

export default Text;
