// Breadcrumb Navigation
import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: LucideIcon;
  onClick?: () => void;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  maxItems?: number;
  className?: string;
}

export function Breadcrumb({
  items,
  separator = <ChevronRight size={14} />,
  maxItems,
  className,
}: BreadcrumbProps) {
  const displayItems = maxItems && items.length > maxItems
    ? [...items.slice(0, 1), { label: '...', onClick: undefined }, ...items.slice(-maxItems + 1)]
    : items;

  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-2', className)}>
      <ol className="flex items-center gap-2">
        {displayItems.map((item, index) => {
          const isLast = index === displayItems.length - 1;
          const Icon = item.icon;
          const isEllipsis = item.label === '...';

          return (
            <li key={index} className="flex items-center gap-2">
              {item.href || item.onClick ? (
                <a
                  href={item.href}
                  onClick={(e) => {
                    if (item.onClick) {
                      e.preventDefault();
                      item.onClick();
                    }
                  }}
                  className={cn(
                    'text-sm transition-colors flex items-center gap-1.5',
                    isLast
                      ? 'text-text font-medium cursor-default'
                      : 'text-text-subtle hover:text-text'
                  )}
                  aria-current={isLast ? 'page' : undefined}
                  style={{ fontSize: tokens.fontSize.sm }}
                >
                  {Icon && <Icon size={14} />}
                  {item.label}
                </a>
              ) : (
                <span
                  className={cn(
                    'text-sm flex items-center gap-1.5',
                    isEllipsis ? 'text-text-subtle' : 'text-text font-medium'
                  )}
                  style={{ fontSize: tokens.fontSize.sm }}
                >
                  {Icon && <Icon size={14} />}
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span className="text-text-subtle" aria-hidden="true">
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
