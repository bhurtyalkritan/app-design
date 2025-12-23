'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title?: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

/**
 * EmptyState Component
 * Display a message when there's no content
 */
export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon, title, description, action, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'text-center bg-background/40 border border-dashed border-border/30 rounded-lg px-4 py-6',
          className
        )}
      >
        {icon && <div className="mb-3 flex justify-center text-text-subtle">{icon}</div>}
        {title && (
          <div className="text-sm font-medium text-text mb-2">{title}</div>
        )}
        <div className="text-xs text-text-subtle/80">{description}</div>
        {action && <div className="mt-4">{action}</div>}
      </div>
    );
  }
);

EmptyState.displayName = 'EmptyState';
