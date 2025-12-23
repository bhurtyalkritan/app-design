// Common button pattern components
import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

export interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: LucideIcon;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'success' | 'warning' | 'outline';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  fullWidth?: boolean;
}

export function ActionButton({
  icon: Icon,
  variant = 'secondary',
  size = 'md',
  loading = false,
  fullWidth = false,
  children,
  className,
  disabled,
  ...props
}: ActionButtonProps) {
  const baseStyles = 'font-medium transition-colors flex items-center gap-2 rounded-lg border disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2';
  
  const variantStyles = {
    primary: 'bg-accent hover:bg-accent/90 text-white border-transparent',
    secondary: 'bg-card hover:bg-card/80 text-text border-border',
    danger: 'bg-red-500 hover:bg-red-600 text-white border-transparent',
    ghost: 'bg-transparent hover:bg-card text-text border-transparent',
    success: 'bg-green-500 hover:bg-green-600 text-white border-transparent',
    warning: 'bg-yellow-500 hover:bg-yellow-600 text-white border-transparent',
    outline: 'bg-transparent hover:bg-accent/10 text-accent border-accent',
  };
  
  const sizeStyles = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg',
  };
  
  const iconSizes = {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
  };

  return (
    <button
      className={cn(
        baseStyles, 
        variantStyles[variant], 
        sizeStyles[size],
        fullWidth && 'w-full justify-center',
        className
      )}
      disabled={disabled || loading}
      style={{
        transition: tokens.transition.base,
        borderRadius: tokens.radius.base,
        fontWeight: tokens.fontWeight.medium,
      }}
      {...props}
    >
      {loading ? (
        <Loader2 size={iconSizes[size]} className="animate-spin" />
      ) : (
        Icon && <Icon size={iconSizes[size]} />
      )}
      {children}
    </button>
  );
}

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  variant?: 'default' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  tooltip?: string;
}

export function IconButton({
  icon: Icon,
  variant = 'default',
  size = 'md',
  tooltip,
  className,
  ...props
}: IconButtonProps) {
  const baseStyles = 'rounded transition-colors flex items-center justify-center flex-shrink-0';
  
  const variantStyles = {
    default: 'hover:bg-background text-text-subtle hover:text-text',
    danger: 'hover:bg-red-500/10 text-text-subtle hover:text-red-400',
    ghost: 'text-text-subtle hover:text-accent',
  };
  
  const sizeStyles = {
    sm: 'p-1',
    md: 'p-1.5',
    lg: 'p-2',
  };
  
  const iconSizes = {
    sm: 12,
    md: 14,
    lg: 16,
  };

  return (
    <button
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      title={tooltip}
      {...props}
    >
      <Icon size={iconSizes[size]} />
    </button>
  );
}

export interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
}

export function ButtonGroup({ children, className }: ButtonGroupProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {children}
    </div>
  );
}

// Usage examples:
/*
import { ActionButton, IconButton, ButtonGroup } from '@/components/design-system/buttons';
import { Save, Trash2, Play } from 'lucide-react';

<ButtonGroup>
  <ActionButton icon={Play} variant="primary" onClick={handleRun}>
    Run All
  </ActionButton>
  <ActionButton icon={Save} variant="secondary" onClick={handleSave}>
    Save
  </ActionButton>
  <IconButton icon={Trash2} variant="danger" onClick={handleDelete} />
</ButtonGroup>
*/
