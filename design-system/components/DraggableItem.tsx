'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface DraggableItemProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  onDoubleClick?: () => void;
  onDragStart?: (e: React.DragEvent) => void;
  draggable?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/**
 * DraggableItem Component
 * An item that can be dragged and double-clicked, commonly used in catalogs and palettes
 */
export const DraggableItem = React.forwardRef<HTMLDivElement, DraggableItemProps>(
  (
    {
      icon,
      title,
      subtitle = 'Drag & Drop',
      actions,
      onDoubleClick,
      onDragStart,
      draggable = true,
      className,
      children,
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        draggable={draggable}
        onDragStart={onDragStart}
        onDoubleClick={onDoubleClick}
        className={cn(
          'group flex items-center gap-3 px-3 py-2',
          'bg-background/40 hover:bg-background/70',
          'border border-transparent hover:border-accent/40',
          'rounded-lg transition select-none',
          draggable && 'cursor-grab active:cursor-grabbing',
          className
        )}
        title={onDoubleClick ? 'Drag to canvas or double-click to add' : 'Drag to canvas'}
      >
        {icon && (
          <div className="w-10 h-10 flex items-center justify-center rounded-md bg-card/80 group-hover:bg-card flex-shrink-0">
            {icon}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="font-medium text-sm text-text truncate">{title}</div>
          {subtitle && (
            <div className="text-[10px] uppercase tracking-wide text-text-subtle/70">
              {subtitle}
            </div>
          )}
          {children}
        </div>
        {actions && <div className="flex items-center gap-1 flex-shrink-0">{actions}</div>}
      </div>
    );
  }
);

DraggableItem.displayName = 'DraggableItem';
