// Link Button - Styled like a link but with button semantics
import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

export interface LinkButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const sizeClasses = {
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

export function LinkButton({
  children,
  onClick,
  icon: Icon,
  iconPosition = 'left',
  size = 'md',
  disabled = false,
  className,
  type = 'button',
}: LinkButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent/80',
        'transition-colors underline-offset-4 hover:underline',
        'focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2 rounded',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        sizeClasses[size],
        className
      )}
      style={{
        transition: tokens.transition.fast,
        fontWeight: tokens.fontWeight.medium,
      }}
    >
      {Icon && iconPosition === 'left' && <Icon size={size === 'xs' ? 12 : size === 'sm' ? 14 : size === 'md' ? 16 : 18} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={size === 'xs' ? 12 : size === 'sm' ? 14 : size === 'md' ? 16 : 18} />}
    </button>
  );
}
