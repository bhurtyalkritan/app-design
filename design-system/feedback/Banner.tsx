// Banner - Full-width notification/announcement
import React from 'react';
import { X, CheckCircle2, XCircle, AlertCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

export interface BannerProps {
  message: string;
  variant?: 'success' | 'error' | 'warning' | 'info' | 'announcement';
  dismissible?: boolean;
  onDismiss?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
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
  announcement: {
    icon: Info,
    className: 'bg-accent/10 border-accent/30 text-accent',
  },
};

export function Banner({
  message,
  variant = 'info',
  dismissible = false,
  onDismiss,
  action,
  className,
}: BannerProps) {
  const config = variantConfig[variant];
  const Icon = config.icon;

  return (
    <div
      role="banner"
      className={cn(
        'flex items-center justify-between gap-4 px-6 py-3 border-b',
        config.className,
        className
      )}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <Icon size={20} className="flex-shrink-0" />
        <p className="text-sm font-medium" style={{ fontSize: tokens.fontSize.sm }}>
          {message}
        </p>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        {action && (
          <button
            onClick={action.onClick}
            className="text-sm font-medium hover:underline transition-colors"
            style={{ fontSize: tokens.fontSize.sm }}
          >
            {action.label}
          </button>
        )}
        {dismissible && (
          <button
            onClick={onDismiss}
            className="p-1 hover:bg-background/20 rounded transition-colors"
            aria-label="Dismiss banner"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
