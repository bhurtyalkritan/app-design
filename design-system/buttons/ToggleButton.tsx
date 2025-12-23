// Toggle Button - Single or group toggle
import React, { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

export interface ToggleButtonProps {
  children: React.ReactNode;
  icon?: LucideIcon;
  pressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-base',
};

export function ToggleButton({
  children,
  icon: Icon,
  pressed: controlledPressed,
  onPressedChange,
  disabled = false,
  size = 'md',
  className,
}: ToggleButtonProps) {
  const [internalPressed, setInternalPressed] = useState(false);
  const pressed = controlledPressed ?? internalPressed;

  const handleClick = () => {
    const newPressed = !pressed;
    if (controlledPressed === undefined) {
      setInternalPressed(newPressed);
    }
    onPressedChange?.(newPressed);
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      aria-pressed={pressed}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium rounded-lg border transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        pressed
          ? 'bg-accent/10 border-accent text-accent'
          : 'bg-transparent border-border text-text hover:bg-card',
        sizeClasses[size],
        className
      )}
      style={{
        transition: tokens.transition.base,
        borderRadius: tokens.radius.base,
        fontWeight: tokens.fontWeight.medium,
      }}
    >
      {Icon && <Icon size={size === 'sm' ? 14 : size === 'md' ? 16 : 18} />}
      {children}
    </button>
  );
}

// Toggle Button Group
export interface ToggleButtonGroupProps {
  children: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
  type?: 'single' | 'multiple';
  className?: string;
}

export function ToggleButtonGroup({
  children,
  value,
  onValueChange,
  type = 'single',
  className,
}: ToggleButtonGroupProps) {
  return (
    <div
      className={cn('inline-flex items-center rounded-lg border border-border', className)}
      role="group"
    >
      {children}
    </div>
  );
}
