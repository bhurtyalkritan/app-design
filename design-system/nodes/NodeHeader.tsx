'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

export interface NodeHeaderProps {
  icon?: LucideIcon | React.ComponentType<{ size?: number; className?: string }>;
  iconSize?: number;
  title: string;
  subtitle?: string | React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}


/**
 * Standardized node header component
 * Provides consistent header layout across all node types
 */
export const NodeHeader = React.forwardRef<HTMLDivElement, NodeHeaderProps>(
  ({ icon: Icon, iconSize = 16, title, subtitle, actions, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center gap-2 mb-2', // Match original DefaultNode spacing
          className
        )}
      >
        {Icon && (
          <Icon size={iconSize} className="text-text-subtle" />
        )}
        <span className="text-sm font-medium text-text">{title}</span>
        {actions && <div className="ml-auto flex items-center gap-1">{actions}</div>}
      </div>
    );
  }
);

NodeHeader.displayName = 'NodeHeader';
