// Layout Primitives - Building blocks for consistent spacing and structure
import React from 'react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';
import type { SpacingToken } from '../tokens';

// Container - Max-width wrapper with consistent padding
export interface ContainerProps {
  children: React.ReactNode;
  /** Size constraint */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Additional CSS classes */
  className?: string;
}

const containerSizes = {
  sm: 'max-w-2xl',
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-full',
};

export function Container({ children, size = 'lg', className }: ContainerProps) {
  return (
    <div className={cn('mx-auto px-4 sm:px-6 lg:px-8', containerSizes[size], className)}>
      {children}
    </div>
  );
}

// Stack - Vertical spacing between children
export interface StackProps {
  children: React.ReactNode;
  /** Spacing between items */
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  /** Horizontal alignment */
  align?: 'start' | 'center' | 'end' | 'stretch';
  /** Whether children should fill available width */
  fullWidth?: boolean;
  /** Additional CSS classes */
  className?: string;
}

const stackSpacing = {
  xs: 'gap-1',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
  '2xl': 'gap-12',
};

const stackAlign = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

export function Stack({ 
  children, 
  spacing = 'md', 
  align = 'stretch', 
  fullWidth = false,
  className 
}: StackProps) {
  return (
    <div
      className={cn(
        'flex flex-col',
        stackSpacing[spacing],
        stackAlign[align],
        fullWidth && 'w-full',
        className
      )}
    >
      {children}
    </div>
  );
}

// Grid - Responsive grid layout
export interface GridProps {
  children: React.ReactNode;
  /** Number of columns */
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  /** Gap between items */
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Responsive breakpoints */
  responsive?: {
    sm?: 1 | 2 | 3 | 4 | 6 | 12;
    md?: 1 | 2 | 3 | 4 | 6 | 12;
    lg?: 1 | 2 | 3 | 4 | 6 | 12;
  };
  /** Additional CSS classes */
  className?: string;
}

const gridCols = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  6: 'grid-cols-6',
  12: 'grid-cols-12',
};

const gridGap = {
  xs: 'gap-1',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
};

export function Grid({ 
  children, 
  cols = 3, 
  gap = 'md', 
  responsive,
  className 
}: GridProps) {
  return (
    <div
      className={cn(
        'grid',
        gridCols[cols],
        gridGap[gap],
        responsive?.sm && `sm:${gridCols[responsive.sm]}`,
        responsive?.md && `md:${gridCols[responsive.md]}`,
        responsive?.lg && `lg:${gridCols[responsive.lg]}`,
        className
      )}
    >
      {children}
    </div>
  );
}

// Divider - Visual separator
export interface DividerProps {
  /** Orientation */
  orientation?: 'horizontal' | 'vertical';
  /** Spacing around divider */
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Optional label */
  label?: string;
  /** Additional CSS classes */
  className?: string;
}

const dividerSpacing = {
  xs: 1,
  sm: 2,
  md: 4,
  lg: 6,
  xl: 8,
};

export function Divider({ 
  orientation = 'horizontal', 
  spacing = 'md', 
  label,
  className 
}: DividerProps) {
  const spacingClass = `${orientation === 'horizontal' ? 'my' : 'mx'}-${dividerSpacing[spacing]}`;

  if (label) {
    return (
      <div className={cn('flex items-center', spacingClass, className)}>
        <div className="flex-1 h-px bg-border" />
        <span className="px-3 text-sm text-text-subtle">{label}</span>
        <div className="flex-1 h-px bg-border" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        'bg-border',
        orientation === 'horizontal' ? 'h-px w-full' : 'w-px h-full',
        spacingClass,
        className
      )}
    />
  );
}

// Spacer - Flexible spacing
export interface SpacerProps {
  /** Fixed height (for vertical spacing) */
  height?: SpacingToken;
  /** Fixed width (for horizontal spacing) */
  width?: SpacingToken;
  /** Flexible space (grows to fill available space) */
  flexible?: boolean;
}

export function Spacer({ height, width, flexible = false }: SpacerProps) {
  if (flexible) {
    return <div className="flex-1" />;
  }

  const style: React.CSSProperties = {};
  if (height) style.height = tokens.spacing[height];
  if (width) style.width = tokens.spacing[width];

  return <div style={style} />;
}

// Box - Primitive with padding
export interface BoxProps {
  children: React.ReactNode;
  /** Padding on all sides */
  padding?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  /** Additional CSS classes */
  className?: string;
}

const boxPadding = {
  xs: 'p-1',
  sm: 'p-2',
  md: 'p-4',
  lg: 'p-6',
  xl: 'p-8',
  '2xl': 'p-12',
};

export function Box({ children, padding = 'md', className }: BoxProps) {
  return (
    <div className={cn(boxPadding[padding], className)}>
      {children}
    </div>
  );
}
