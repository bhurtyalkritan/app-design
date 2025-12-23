'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface CategorySectionProps {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * CategorySection Component
 * A section with a title header and content area
 */
export const CategorySection = React.forwardRef<HTMLDivElement, CategorySectionProps>(
  ({ title, action, children, className }, ref) => {
    return (
      <div ref={ref} className={cn('space-y-2', className)}>
        <div className="flex items-center justify-between">
          <div className="text-[11px] uppercase tracking-wide text-text-subtle font-semibold">
            {title}
          </div>
          {action && <div>{action}</div>}
        </div>
        <div className="space-y-2">{children}</div>
      </div>
    );
  }
);

CategorySection.displayName = 'CategorySection';
