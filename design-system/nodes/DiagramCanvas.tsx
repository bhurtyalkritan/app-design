'use client';

import React from 'react';
import { Node } from '@/types';
import { cn } from '@/lib/utils';
import { colors } from '../tokens/colors';

export interface DiagramCanvasProps {
  node: Node;
  selected: boolean;
  isDragging: boolean;
  width: number;
  height: number;
  backgroundColor?: string;
  borderColor?: string;
  opacity?: number;
  texture?: 'grid' | 'dotted' | 'lined' | 'blank';
  children: React.ReactNode;
  onMouseDown: (e: React.MouseEvent) => void;
  className?: string;
}

const textureOptions: Record<string, React.CSSProperties> = {
  grid: {
    backgroundImage: `
      linear-gradient(to right, ${colors.diagram.textures.grid} 1px, transparent 1px),
      linear-gradient(to bottom, ${colors.diagram.textures.grid} 1px, transparent 1px)
    `,
    backgroundSize: '36px 36px',
  },
  dotted: {
    backgroundImage: `radial-gradient(${colors.diagram.textures.dotted} 1px, transparent 1px)`,
    backgroundSize: '18px 18px',
  },
  lined: {
    backgroundImage: `linear-gradient(to bottom, ${colors.diagram.textures.lined} 1px, transparent 1px)`,
    backgroundSize: '28px 28px',
  },
  blank: {},
};

const hexToRgba = (value: string, alpha: number) => {
  if (!value) return `rgba(17, 24, 39, ${alpha})`;
  if (value.startsWith('rgba')) return value;
  const hex = value.replace('#', '');
  if (hex.length !== 6 && hex.length !== 3) return value;

  const expand = hex.length === 3
    ? hex.split('').map((char) => char + char).join('')
    : hex;

  const intVal = parseInt(expand, 16);
  const r = (intVal >> 16) & 255;
  const g = (intVal >> 8) & 255;
  const b = intVal & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

/**
 * Diagram Canvas Component
 * Reusable canvas wrapper for diagram and circuit nodes
 * Provides consistent styling, textures, and interaction patterns
 */
export const DiagramCanvas: React.FC<DiagramCanvasProps> = ({
  node,
  selected,
  isDragging,
  width,
  height,
  backgroundColor = colors.diagram.backgrounds.default,
  borderColor = colors.diagram.borders.default,
  opacity = 92,
  texture = 'grid',
  children,
  onMouseDown,
  className,
}) => {
  const backgroundWithOpacity = React.useMemo(
    () => hexToRgba(backgroundColor, Math.min(Math.max(opacity, 5), 100) / 100),
    [backgroundColor, opacity]
  );

  return (
    <div
      className={cn(
        'rounded-2xl transition-all duration-200 border-2 overflow-hidden backdrop-blur-md select-none relative group',
        selected ? 'ring-2 ring-accent shadow-xl shadow-accent/25 z-30' : 'hover:shadow-lg',
        isDragging ? 'cursor-grabbing opacity-80' : 'cursor-move',
        className
      )}
      style={{
        width,
        height,
        borderColor,
        backgroundColor: backgroundWithOpacity,
        ...(textureOptions[texture] || textureOptions.grid),
        willChange: 'transform',
      }}
      onMouseDown={onMouseDown}
    >
      <div className="absolute inset-0 pointer-events-none border border-white/5" />
      {children}
    </div>
  );
};
