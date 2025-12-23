/**
 * Grid Component
 * Responsive grid layout
 */

import React from 'react';

export interface GridProps {
  /** Number of columns */
  columns?: 1 | 2 | 3 | 4 | 5 | 6 | 12 | 'auto';
  /** Responsive columns: { sm, md, lg, xl } */
  responsive?: {
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  /** Gap between items */
  gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Row gap */
  rowGap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Column gap */
  colGap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Align items */
  align?: 'start' | 'center' | 'end' | 'stretch';
  /** Children elements */
  children: React.ReactNode;
  /** Custom className */
  className?: string;
}

const gapMap = {
  none: 'gap-0',
  xs: 'gap-1',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
};

const colsMap: Record<number | string, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  12: 'grid-cols-12',
  auto: 'grid-cols-auto',
};

const alignMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
};

export const Grid: React.FC<GridProps> = ({
  columns = 1,
  responsive,
  gap = 'md',
  rowGap,
  colGap,
  align = 'stretch',
  children,
  className = '',
}) => {
  const gapClass = !rowGap && !colGap ? gapMap[gap] : '';
  const rowGapClass = rowGap ? `row-${gapMap[rowGap]}` : '';
  const colGapClass = colGap ? `col-${gapMap[colGap]}` : '';

  let responsiveClasses = '';
  if (responsive) {
    if (responsive.sm) responsiveClasses += ` sm:grid-cols-${responsive.sm}`;
    if (responsive.md) responsiveClasses += ` md:grid-cols-${responsive.md}`;
    if (responsive.lg) responsiveClasses += ` lg:grid-cols-${responsive.lg}`;
    if (responsive.xl) responsiveClasses += ` xl:grid-cols-${responsive.xl}`;
  }

  return (
    <div
      className={`grid ${colsMap[columns]} ${gapClass} ${rowGapClass} ${colGapClass} ${alignMap[align]} ${responsiveClasses} ${className}`}
    >
      {children}
    </div>
  );
};

export interface GridItemProps {
  /** Column span */
  colSpan?: 1 | 2 | 3 | 4 | 5 | 6 | 12 | 'full';
  /** Row span */
  rowSpan?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Children elements */
  children: React.ReactNode;
  /** Custom className */
  className?: string;
}

const colSpanMap: Record<number | string, string> = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
  5: 'col-span-5',
  6: 'col-span-6',
  12: 'col-span-12',
  full: 'col-span-full',
};

const rowSpanMap: Record<number, string> = {
  1: 'row-span-1',
  2: 'row-span-2',
  3: 'row-span-3',
  4: 'row-span-4',
  5: 'row-span-5',
  6: 'row-span-6',
};

export const GridItem: React.FC<GridItemProps> = ({
  colSpan = 1,
  rowSpan,
  children,
  className = '',
}) => {
  return (
    <div className={`${colSpanMap[colSpan]} ${rowSpan ? rowSpanMap[rowSpan] : ''} ${className}`}>
      {children}
    </div>
  );
};

export default Grid;
