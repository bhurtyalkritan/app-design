'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { colors } from '../tokens/colors';

export interface CircuitPortProps {
  id: string;
  label?: string;
  side: 'left' | 'right' | 'top' | 'bottom';
  position: { x: number; y: number };
  onClick?: (e: React.MouseEvent, portId: string) => void;
  isInput?: boolean;
  title?: string;
  className?: string;
}

/**
 * Circuit Port Component
 * Specialized connection port for circuit nodes
 * Supports directional connections and custom positioning
 */
export const CircuitPort: React.FC<CircuitPortProps> = ({
  id,
  label,
  side,
  position,
  onClick,
  isInput = true,
  title,
  className,
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onClick) {
      onClick(e, id);
    }
  };

  const getPositionStyle = () => {
    switch (side) {
      case 'left':
        return {
          left: position.x - 4,
          top: position.y - 4,
        };
      case 'right':
        return {
          right: -position.x - 4,
          top: position.y - 4,
        };
      case 'top':
        return {
          left: position.x - 4,
          top: position.y - 4,
        };
      case 'bottom':
        return {
          left: position.x - 4,
          bottom: -position.y - 4,
        };
    }
  };

  return (
    <div
      className={cn(
        'circuit-port absolute w-2 h-2 rounded-full cursor-pointer transition-all',
        colors.circuit.port.bg,
        colors.circuit.port.border,
        'border-2',
        isInput ? colors.circuit.port.borderHover : 'hover:border-green-400',
        isInput ? colors.circuit.port.bgHover : 'hover:bg-green-50',
        'hover:scale-125',
        'shadow-sm',
        className
      )}
      style={{
        ...getPositionStyle(),
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        zIndex: 10,
      }}
      onClick={handleClick}
      title={title || (isInput ? `${label || id} - Click to connect input` : `${label || id} - Click to start connection`)}
    />
  );
};
