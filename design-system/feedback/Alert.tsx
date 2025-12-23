// Alert Component - Inline feedback messages
import React from 'react';
import { X, CheckCircle2, XCircle, AlertCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

export interface AlertProps {
  title: string;
  description?: string;
  variant?: 'success' | 'error' | 'warning' | 'info';
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

const variantConfig = {
  success: {
    icon: CheckCircle2,
    className: 'bg-green-400/10 border-green-400/30 text-green-400',
  },
  error: {
    icon: XCircle,
    className: 'bg-red-400/10 border-red-400/30 text-red-400',
  },
  warning: {
    icon: AlertCircle,
    className: 'bg-yellow-400/10 border-yellow-400/30 text-yellow-400',
  },
  info: {
    icon: Info,
    className: 'bg-blue-400/10 border-blue-400/30 text-blue-400',
  },
};

export function Alert({
  title,
  description,
  variant = 'info',
  dismissible = false,
  onDismiss,
  className,
}: AlertProps) {
  const config = variantConfig[variant];
  const Icon = config.icon;

  return (
    <div
      role="alert"
      className={cn(
        'flex items-start gap-3 p-4 rounded-lg border',
        config.className,
        className
      )}
      style={{ borderRadius: tokens.radius.base }}
    >
      <Icon size={20} className="flex-shrink-0 mt-0.5" />
      
      <div className="flex-1 min-w-0">
        <h4
          className="font-medium"
          style={{ fontSize: tokens.fontSize.sm, fontWeight: tokens.fontWeight.medium }}
        >
          {title}
        </h4>
        {description && (
          <p
            className="mt-1 opacity-90"
            style={{ fontSize: tokens.fontSize.xs }}
          >
            {description}
          </p>
        )}
      </div>

      {dismissible && (
        <button
          onClick={onDismiss}
          className="flex-shrink-0 p-1 hover:bg-background/20 rounded transition-colors"
          aria-label="Dismiss alert"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
