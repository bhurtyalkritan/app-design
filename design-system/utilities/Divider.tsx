/**
 * Divider Component
 * Horizontal or vertical line to separate content
 */

import React from 'react';
import { tokens } from '../tokens';

export interface DividerProps {
  /** Orientation of the divider */
  orientation?: 'horizontal' | 'vertical';
  /** Variant style */
  variant?: 'solid' | 'dashed' | 'dotted';
  /** Custom thickness */
  thickness?: number;
  /** Custom color */
  color?: string;
  /** Margin spacing around divider */
  spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  /** Optional label text */
  label?: string;
  /** Label alignment */
  labelAlign?: 'left' | 'center' | 'right';
  /** Custom className */
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  variant = 'solid',
  thickness = 1,
  color = 'rgb(75 85 99 / 0.3)',
  spacing = 'md',
  label,
  labelAlign = 'center',
  className = '',
}) => {
  const spacingMap = {
    none: '0',
    sm: tokens.spacing.sm,
    md: tokens.spacing.md,
    lg: tokens.spacing.lg,
    xl: tokens.spacing.xl,
  };

  const borderStyleMap = {
    solid: 'solid',
    dashed: 'dashed',
    dotted: 'dotted',
  };

  const isHorizontal = orientation === 'horizontal';

  if (label && isHorizontal) {
    const alignmentClass = {
      left: 'justify-start',
      center: 'justify-center',
      right: 'justify-end',
    };

    return (
      <div
        className={`flex items-center ${alignmentClass[labelAlign]} gap-4 ${className}`}
        style={{
          margin: `${spacingMap[spacing]} 0`,
        }}
      >
        {labelAlign !== 'left' && (
          <div
            style={{
              flex: labelAlign === 'center' ? 1 : 'none',
              height: `${thickness}px`,
              backgroundColor: color,
              borderStyle: borderStyleMap[variant],
            }}
          />
        )}
        <span className="text-sm text-gray-400 font-medium whitespace-nowrap">
          {label}
        </span>
        {labelAlign !== 'right' && (
          <div
            style={{
              flex: labelAlign === 'center' ? 1 : 'none',
              height: `${thickness}px`,
              backgroundColor: color,
              borderStyle: borderStyleMap[variant],
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={className}
      style={
        isHorizontal
          ? {
              width: '100%',
              height: `${thickness}px`,
              backgroundColor: color,
              borderStyle: borderStyleMap[variant],
              margin: `${spacingMap[spacing]} 0`,
            }
          : {
              height: '100%',
              width: `${thickness}px`,
              backgroundColor: color,
              borderStyle: borderStyleMap[variant],
              margin: `0 ${spacingMap[spacing]}`,
            }
      }
    />
  );
};

export default Divider;
