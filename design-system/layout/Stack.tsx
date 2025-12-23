/**
 * Stack Component
 * Vertical/horizontal flex stack layout
 */

import React from 'react';

export interface StackProps {
  /** Stack direction */
  direction?: 'horizontal' | 'vertical';
  /** Gap between items */
  gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Alignment on cross axis */
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  /** Justify on main axis */
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  /** Whether items should wrap */
  wrap?: boolean;
  /** Whether to take full width */
  fullWidth?: boolean;
  /** Children elements */
  children: React.ReactNode;
  /** Custom className */
  className?: string;
  /** HTML element to render as */
  as?: 'div' | 'section' | 'article' | 'nav' | 'aside';
}

const gapMap = {
  none: 'gap-0',
  xs: 'gap-1',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
};

const alignMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
  baseline: 'items-baseline',
};

const justifyMap = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
};

export const Stack: React.FC<StackProps> = ({
  direction = 'vertical',
  gap = 'md',
  align = 'stretch',
  justify = 'start',
  wrap = false,
  fullWidth = false,
  children,
  className = '',
  as: Component = 'div',
}) => {
  const flexDirection = direction === 'horizontal' ? 'flex-row' : 'flex-col';

  return (
    <Component
      className={`flex ${flexDirection} ${gapMap[gap]} ${alignMap[align]} ${justifyMap[justify]} ${
        wrap ? 'flex-wrap' : ''
      } ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {children}
    </Component>
  );
};

export const HStack: React.FC<Omit<StackProps, 'direction'>> = (props) => (
  <Stack {...props} direction="horizontal" />
);

export const VStack: React.FC<Omit<StackProps, 'direction'>> = (props) => (
  <Stack {...props} direction="vertical" />
);

export default Stack;
