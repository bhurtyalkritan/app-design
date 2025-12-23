// Badge components for status, labels, and tags
import React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface StatusBadgeProps {
  status: 'success' | 'error' | 'warning' | 'info' | 'pending';
  children: React.ReactNode;
  className?: string;
}

export function StatusBadge({ status, children, className }: StatusBadgeProps) {
  const statusStyles = {
    success: 'bg-green-400/10 border-green-400/30 text-green-400',
    error: 'bg-red-400/10 border-red-400/30 text-red-400',
    warning: 'bg-yellow-400/10 border-yellow-400/30 text-yellow-400',
    info: 'bg-blue-400/10 border-blue-400/30 text-blue-400',
    pending: 'bg-gray-400/10 border-gray-400/30 text-gray-400',
  };

  return (
    <span
      className={cn(
        'px-2 py-0.5 border rounded text-xs font-medium whitespace-nowrap',
        statusStyles[status],
        className
      )}
    >
      {children}
    </span>
  );
}

export interface TagBadgeProps {
  children: React.ReactNode;
  onRemove?: () => void;
  variant?: 'default' | 'primary' | 'secondary';
  className?: string;
}

export function TagBadge({ children, onRemove, variant = 'default', className }: TagBadgeProps) {
  const variantStyles = {
    default: 'bg-card border-border/30 text-text',
    primary: 'bg-accent/10 border-accent/30 text-accent',
    secondary: 'bg-purple-400/10 border-purple-400/30 text-purple-400',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 border rounded text-xs font-medium',
        variantStyles[variant],
        className
      )}
    >
      {children}
      {onRemove && (
        <button
          onClick={onRemove}
          className="hover:text-text-subtle transition-colors"
          type="button"
        >
          <X size={12} />
        </button>
      )}
    </span>
  );
}

export interface CountBadgeProps {
  count: number;
  max?: number;
  variant?: 'default' | 'accent' | 'danger';
  className?: string;
}

export function CountBadge({ count, max, variant = 'default', className }: CountBadgeProps) {
  const variantStyles = {
    default: 'bg-card border-border/30 text-text-subtle',
    accent: 'bg-accent text-white',
    danger: 'bg-red-500 text-white',
  };

  const displayCount = max && count > max ? `${max}+` : count;

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 border rounded-full text-[10px] font-semibold',
        variantStyles[variant],
        className
      )}
    >
      {displayCount}
    </span>
  );
}

export interface LabelBadgeProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export function LabelBadge({ children, color, className }: LabelBadgeProps) {
  return (
    <span
      className={cn(
        'px-2 py-0.5 border rounded text-xs font-medium whitespace-nowrap',
        className
      )}
      style={color ? { 
        backgroundColor: `${color}10`,
        borderColor: `${color}30`,
        color: color,
      } : undefined}
    >
      {children}
    </span>
  );
}

// Usage examples:
/*
import { StatusBadge, TagBadge, CountBadge, LabelBadge } from '@/components/design-system/badges';

<StatusBadge status="success">Passed</StatusBadge>
<StatusBadge status="error">Failed</StatusBadge>

<TagBadge onRemove={() => console.log('remove')}>python</TagBadge>
<TagBadge variant="primary">featured</TagBadge>

<CountBadge count={5} />
<CountBadge count={100} max={99} variant="accent" />

<LabelBadge color="#FF6B6B">High Priority</LabelBadge>
*/
