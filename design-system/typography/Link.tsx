/**
 * Link Component
 * Anchor links with variants
 */

import React from 'react';

export interface LinkProps {
  /** Link content */
  children: React.ReactNode;
  /** Link URL */
  href?: string;
  /** Open in new tab */
  external?: boolean;
  /** Color variant */
  variant?: 'default' | 'primary' | 'muted' | 'danger';
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Show underline */
  underline?: 'always' | 'hover' | 'none';
  /** Whether link is disabled */
  disabled?: boolean;
  /** Click handler */
  onClick?: (e: React.MouseEvent) => void;
  /** Custom className */
  className?: string;
}

const variantMap = {
  default: 'text-gray-900 hover:text-gray-700',
  primary: 'text-blue-600 hover:text-blue-700',
  muted: 'text-gray-500 hover:text-gray-700',
  danger: 'text-red-600 hover:text-red-700',
};

const sizeMap = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

const underlineMap = {
  always: 'underline',
  hover: 'no-underline hover:underline',
  none: 'no-underline',
};

export const Link: React.FC<LinkProps> = ({
  children,
  href = '#',
  external = false,
  variant = 'primary',
  size = 'md',
  underline = 'hover',
  disabled = false,
  onClick,
  className = '',
}) => {
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <a
      href={disabled ? undefined : href}
      onClick={disabled ? undefined : onClick}
      className={`inline-flex items-center gap-1 font-medium transition-colors ${sizeMap[size]} ${variantMap[variant]} ${underlineMap[underline]} ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      } ${className}`}
      {...externalProps}
    >
      {children}
      {external && (
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      )}
    </a>
  );
};

export default Link;
