// Card Component - Container for content
import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

export interface CardProps {
  children: React.ReactNode;
  /** Visual variant */
  variant?: 'default' | 'outlined' | 'elevated' | 'ghost';
  /** Padding size */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Whether card is interactive (hover effects) */
  interactive?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Additional CSS classes */
  className?: string;
}

const variantClasses = {
  default: 'bg-card border border-border',
  outlined: 'bg-transparent border-2 border-border',
  elevated: 'bg-card border border-border shadow-lg',
  ghost: 'bg-transparent',
};

const paddingClasses = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  interactive = false,
  onClick,
  className,
}: CardProps) {
  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      onClick={onClick}
      className={cn(
        'rounded-lg',
        variantClasses[variant],
        paddingClasses[padding],
        interactive && 'transition-all hover:shadow-md hover:scale-[1.02] cursor-pointer',
        onClick && 'w-full text-left',
        className
      )}
      style={{
        transition: tokens.transition.base,
        borderRadius: tokens.radius.lg,
      }}
    >
      {children}
    </Component>
  );
}

// Card Header
export interface CardHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
  className?: string;
}

export function CardHeader({ title, subtitle, icon: Icon, action, className }: CardHeaderProps) {
  return (
    <div className={cn('flex items-start justify-between mb-4', className)}>
      <div className="flex items-start gap-3 flex-1 min-w-0">
        {Icon && (
          <div className="flex-shrink-0 mt-0.5">
            <Icon size={20} className="text-text-subtle" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3
            className="font-semibold text-text truncate"
            style={{ fontSize: tokens.fontSize.base, fontWeight: tokens.fontWeight.semibold }}
          >
            {title}
          </h3>
          {subtitle && (
            <p
              className="text-text-subtle mt-0.5"
              style={{ fontSize: tokens.fontSize.sm }}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {action && <div className="flex-shrink-0 ml-3">{action}</div>}
    </div>
  );
}

// Card Content
export interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return <div className={cn('text-text-subtle', className)}>{children}</div>;
}

// Card Footer
export interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div className={cn('flex items-center gap-3 mt-4 pt-4 border-t border-border', className)}>
      {children}
    </div>
  );
}

// Stat Card - For displaying metrics
export interface StatCardProps {
  label: string;
  value: string | number;
  change?: number;
  icon?: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
}

export function StatCard({ label, value, change, icon: Icon, trend = 'neutral', className }: StatCardProps) {
  const trendColors = {
    up: 'text-green-400',
    down: 'text-red-400',
    neutral: 'text-text-subtle',
  };

  const trendSymbols = {
    up: '↑',
    down: '↓',
    neutral: '→',
  };

  return (
    <Card variant="elevated" padding="lg" className={className}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-text-subtle mb-1">{label}</p>
          <p className="text-3xl font-bold text-text" style={{ fontWeight: tokens.fontWeight.bold }}>
            {value}
          </p>
          {change !== undefined && (
            <p className={cn('text-sm mt-1 flex items-center gap-1', trendColors[trend])}>
              <span>{trendSymbols[trend]}</span>
              <span>{Math.abs(change)}%</span>
            </p>
          )}
        </div>
        {Icon && (
          <div className="flex-shrink-0 p-3 bg-accent/10 rounded-lg">
            <Icon size={24} className="text-accent" />
          </div>
        )}
      </div>
    </Card>
  );
}

// Image Card
export interface ImageCardProps {
  image: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
  aspectRatio?: '1/1' | '4/3' | '16/9' | '21/9';
  className?: string;
}

export function ImageCard({
  image,
  title,
  description,
  actions,
  aspectRatio = '16/9',
  className,
}: ImageCardProps) {
  return (
    <Card variant="elevated" padding="none" className={className}>
      <div className="relative overflow-hidden rounded-t-lg" style={{ aspectRatio }}>
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-text mb-1" style={{ fontWeight: tokens.fontWeight.semibold }}>
          {title}
        </h3>
        {description && <p className="text-sm text-text-subtle">{description}</p>}
        {actions && <div className="mt-4 flex items-center gap-2">{actions}</div>}
      </div>
    </Card>
  );
}
