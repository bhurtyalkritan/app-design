'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { IconButton } from '../primitives/IconButton';

export interface PanelProps {
  title: string;
  subtitle?: string;
  variant?: 'floating' | 'inline';
  collapsible?: boolean;
  collapsed?: boolean;
  onCollapse?: (collapsed: boolean) => void;
  onClose?: () => void;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  width?: string;
}

/**
 * Panel Component
 * A versatile panel/sidebar component with optional collapsing and close actions
 */
export const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  (
    {
      title,
      subtitle,
      variant = 'floating',
      collapsible = false,
      collapsed = false,
      onCollapse,
      onClose,
      actions,
      children,
      className,
      width = 'w-64',
    },
    ref
  ) => {
    const isFloating = variant === 'floating';

    const panelClasses = cn(
      'max-h-[70vh] bg-card/90 backdrop-blur-md border border-border/40 rounded-2xl flex flex-col',
      isFloating ? `${width} shadow-2xl` : `${width} shadow-xl border-border/50`,
      className
    );

    const wrapperClasses = cn(
      'relative',
      isFloating && 'transition-all duration-300 ease-out',
      isFloating && collapsible && (collapsed ? `-translate-x-[${width.replace('w-', '')}px]` : 'translate-x-0')
    );

    const rootClasses = cn(
      isFloating ? 'absolute left-6 top-24 z-30' : 'relative z-30'
    );

    return (
      <div ref={ref} className={rootClasses}>
        <div className={wrapperClasses}>
          <div className={panelClasses}>
            {/* Header */}
            <div className="px-4 pt-4 pb-3 border-b border-border/30 flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-semibold text-text truncate">{title}</h2>
                {subtitle && (
                  <p className="text-[11px] text-text-subtle truncate">{subtitle}</p>
                )}
              </div>
              {actions && <div className="flex items-center gap-1">{actions}</div>}
              {onClose && (
                <IconButton
                  size="sm"
                  onClick={onClose}
                  title="Close"
                  className="text-text-subtle hover:text-red-300"
                >
                  <X size={14} />
                </IconButton>
              )}
            </div>

            {/* Content */}
            {children}
          </div>

          {/* Collapse Toggle (Floating only) */}
          {isFloating && collapsible && onCollapse && (
            <button
              onClick={() => onCollapse(!collapsed)}
              className="absolute -right-4 top-12 w-8 h-8 rounded-full bg-card/90 backdrop-blur-md border border-border/40 flex items-center justify-center text-text-subtle hover:text-accent hover:border-accent/40 transition"
              title={collapsed ? 'Expand' : 'Collapse'}
            >
              {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
          )}
        </div>
      </div>
    );
  }
);

Panel.displayName = 'Panel';
