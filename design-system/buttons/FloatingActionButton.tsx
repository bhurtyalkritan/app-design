// Floating Action Button (FAB)
import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

export interface FloatingActionButtonProps {
  icon: LucideIcon;
  onClick: () => void;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'danger';
  label?: string;
  disabled?: boolean;
  className?: string;
}

const positionClasses = {
  'bottom-right': 'fixed bottom-6 right-6',
  'bottom-left': 'fixed bottom-6 left-6',
  'top-right': 'fixed top-6 right-6',
  'top-left': 'fixed top-6 left-6',
};

const sizeClasses = {
  sm: 'w-12 h-12',
  md: 'w-14 h-14',
  lg: 'w-16 h-16',
};

const iconSizes = {
  sm: 20,
  md: 24,
  lg: 28,
};

const variantClasses = {
  primary: 'bg-accent hover:bg-accent/90 text-white',
  secondary: 'bg-card hover:bg-card/80 text-text border border-border',
  danger: 'bg-red-500 hover:bg-red-600 text-white',
};

export function FloatingActionButton({
  icon: Icon,
  onClick,
  position = 'bottom-right',
  size = 'md',
  variant = 'primary',
  label,
  disabled = false,
  className,
}: FloatingActionButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        'flex items-center justify-center rounded-full shadow-lg',
        'transition-all hover:shadow-xl hover:scale-105',
        'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        positionClasses[position],
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      style={{
        zIndex: tokens.zIndex.sticky,
        transition: tokens.transition.base,
        boxShadow: tokens.shadow.lg,
      }}
    >
      <Icon size={iconSizes[size]} />
    </button>
  );
}
