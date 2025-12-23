/**
 * Node Variant Utilities
 * Helper functions for applying consistent node styling
 */

import { cn } from '@/lib/utils';
import { colors, ColorScheme } from '../tokens/colors';

export interface NodeVariantConfig {
  colorScheme: ColorScheme;
  selected: boolean;
  isDragging: boolean;
  isFrozen?: boolean;
  positioning?: 'absolute' | 'relative';
}

/**
 * Get base node classes with variant styling
 */
export function getNodeVariantClasses({
  colorScheme,
  selected,
  isDragging,
  isFrozen = false,
  positioning = 'absolute',
}: NodeVariantConfig): string {
  const scheme = colors.nodeSchemes[colorScheme] || colors.nodeSchemes.green;

  return cn(
    // Base styles - EXACTLY matching the original DefaultNode
    'node-card bg-card/90 backdrop-blur-sm border-2 rounded-lg cursor-move transition-all duration-100 z-20 select-none',
    positioning === 'absolute' ? 'absolute' : 'relative',
    
    // Color scheme border
    scheme.border,

    // Selected state - ring with accent color
    selected && 'ring-2 ring-accent shadow-lg shadow-accent/20 z-30',
    !selected && 'hover:shadow-md',

    // Drag state
    isDragging && 'cursor-grabbing opacity-80',

    // Frozen state
    isFrozen && 'cursor-not-allowed opacity-60'
  );
}

/**
 * Get node style object with positioning
 */
export function getNodePositionStyle(
  position: { x: number; y: number },
  width?: number | string,
  height?: number | string,
  minHeight?: number | string
): React.CSSProperties {
  return {
    left: position.x,
    top: position.y,
    width,
    height,
    minHeight,
    willChange: 'transform',
  };
}

/**
 * Get port color classes for a color scheme
 */
export function getPortColorClasses(colorScheme: ColorScheme) {
  const scheme = colors.nodeSchemes[colorScheme];

  return {
    base: cn(
      'rounded-full border-2 border-white shadow-md',
      'hover:scale-125 transition-all cursor-crosshair',
      scheme.port
    ),
    hover: scheme.portHover,
  };
}
