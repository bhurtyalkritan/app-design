// Typography Components
import React from 'react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

// Heading Component
export interface HeadingProps {
  children: React.ReactNode;
  /** Heading level */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Visual size (can differ from semantic level) */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  /** Font weight */
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
  /** Additional CSS classes */
  className?: string;
  /** HTML element to render as */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span';
}

const headingSizes = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
  '3xl': 'text-3xl',
  '4xl': 'text-4xl',
};

const headingWeights = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

const headingAligns = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

export function Heading({
  children,
  level = 2,
  size,
  weight = 'semibold',
  align = 'left',
  className,
  as,
}: HeadingProps) {
  const Component = as || (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6');
  
  // Default size based on level if not specified
  const defaultSizes = {
    1: '3xl',
    2: '2xl',
    3: 'xl',
    4: 'lg',
    5: 'md',
    6: 'sm',
  } as const;
  
  const effectiveSize = size || defaultSizes[level];

  return (
    <Component
      className={cn(
        'text-text',
        headingSizes[effectiveSize],
        headingWeights[weight],
        headingAligns[align],
        className
      )}
    >
      {children}
    </Component>
  );
}

// Text Component
export interface TextProps {
  children: React.ReactNode;
  /** Size variant */
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';
  /** Font weight */
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  /** Text color variant */
  color?: 'primary' | 'secondary' | 'disabled' | 'inverse' | 'danger' | 'success' | 'warning';
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
  /** Line height */
  leading?: 'tight' | 'normal' | 'relaxed';
  /** Truncate with ellipsis */
  truncate?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** HTML element to render as */
  as?: 'p' | 'span' | 'div' | 'label';
}

const textSizes = {
  xs: 'text-xs',
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
};

const textWeights = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

const textColors = {
  primary: 'text-text',
  secondary: 'text-text-subtle',
  disabled: 'text-text-disabled',
  inverse: 'text-text-inverse',
  danger: 'text-red-400',
  success: 'text-green-400',
  warning: 'text-yellow-400',
};

const textAligns = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const textLeadings = {
  tight: 'leading-tight',
  normal: 'leading-normal',
  relaxed: 'leading-relaxed',
};

export function Text({
  children,
  size = 'base',
  weight = 'normal',
  color = 'primary',
  align = 'left',
  leading = 'normal',
  truncate = false,
  className,
  as: Component = 'p',
}: TextProps) {
  return (
    <Component
      className={cn(
        textSizes[size],
        textWeights[weight],
        textColors[color],
        textAligns[align],
        textLeadings[leading],
        truncate && 'truncate',
        className
      )}
    >
      {children}
    </Component>
  );
}

// Code Component
export interface CodeProps {
  children: React.ReactNode;
  /** Display as block or inline */
  variant?: 'inline' | 'block';
  /** Programming language (for syntax highlighting hint) */
  language?: string;
  /** Additional CSS classes */
  className?: string;
}

export function Code({ 
  children, 
  variant = 'inline', 
  language,
  className 
}: CodeProps) {
  if (variant === 'block') {
    return (
      <pre
        className={cn(
          'bg-card border border-border rounded-lg p-4',
          'overflow-x-auto text-sm font-mono',
          'text-text',
          className
        )}
        data-language={language}
      >
        <code>{children}</code>
      </pre>
    );
  }

  return (
    <code
      className={cn(
        'bg-card border border-border rounded px-1.5 py-0.5',
        'text-sm font-mono',
        'text-text',
        className
      )}
    >
      {children}
    </code>
  );
}

// Link Component
export interface LinkProps {
  children: React.ReactNode;
  /** Link destination */
  href: string;
  /** Open in new tab */
  external?: boolean;
  /** Size variant */
  size?: 'xs' | 'sm' | 'base' | 'lg';
  /** Underline style */
  underline?: 'none' | 'hover' | 'always';
  /** Additional CSS classes */
  className?: string;
}

const linkSizes = {
  xs: 'text-xs',
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
};

const linkUnderlines = {
  none: 'no-underline',
  hover: 'no-underline hover:underline',
  always: 'underline',
};

export function Link({
  children,
  href,
  external = false,
  size = 'base',
  underline = 'hover',
  className,
}: LinkProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'text-accent hover:text-accent/80 transition-colors',
        linkSizes[size],
        linkUnderlines[underline],
        className
      )}
    >
      {children}
    </a>
  );
}
