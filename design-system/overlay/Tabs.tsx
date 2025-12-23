// Tabs Component
import React, { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

export interface TabItem {
  /** Unique identifier */
  id: string;
  /** Tab label */
  label: string;
  /** Optional icon */
  icon?: LucideIcon;
  /** Optional badge count */
  badge?: number;
  /** Whether tab is disabled */
  disabled?: boolean;
  /** Tab content */
  content: React.ReactNode;
}

export interface TabsProps {
  /** Array of tab items */
  items: TabItem[];
  /** Initially active tab ID */
  defaultTab?: string;
  /** Controlled active tab ID */
  activeTab?: string;
  /** Called when active tab changes */
  onTabChange?: (tabId: string) => void;
  /** Visual variant */
  variant?: 'line' | 'pills' | 'enclosed';
  /** Size preset */
  size?: 'sm' | 'md' | 'lg';
  /** Whether tabs can be keyboard navigated */
  keyboardNavigation?: boolean;
  /** Additional CSS classes for container */
  className?: string;
}

const sizeClasses = {
  sm: 'text-xs px-3 py-1.5',
  md: 'text-sm px-4 py-2',
  lg: 'text-base px-5 py-2.5',
};

export function Tabs({
  items,
  defaultTab,
  activeTab: controlledActiveTab,
  onTabChange,
  variant = 'line',
  size = 'md',
  keyboardNavigation = true,
  className,
}: TabsProps) {
  const [internalActiveTab, setInternalActiveTab] = useState(
    defaultTab || items[0]?.id
  );

  const activeTab = controlledActiveTab ?? internalActiveTab;

  const handleTabChange = (tabId: string) => {
    if (!controlledActiveTab) {
      setInternalActiveTab(tabId);
    }
    onTabChange?.(tabId);
  };

  const handleKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    if (!keyboardNavigation) return;

    let nextIndex = currentIndex;

    if (e.key === 'ArrowLeft') {
      nextIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
    } else if (e.key === 'ArrowRight') {
      nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
    } else {
      return;
    }

    // Skip disabled tabs
    while (items[nextIndex]?.disabled && nextIndex !== currentIndex) {
      if (e.key === 'ArrowLeft') {
        nextIndex = nextIndex > 0 ? nextIndex - 1 : items.length - 1;
      } else {
        nextIndex = nextIndex < items.length - 1 ? nextIndex + 1 : 0;
      }
    }

    if (!items[nextIndex]?.disabled) {
      handleTabChange(items[nextIndex].id);
    }
  };

  const activeContent = items.find((item) => item.id === activeTab)?.content;

  return (
    <div className={cn('flex flex-col', className)}>
      {/* Tab List */}
      <div
        role="tablist"
        className={cn(
          'flex items-center',
          variant === 'line' && 'border-b border-border',
          variant === 'pills' && 'gap-1 bg-background/50 p-1 rounded-lg',
          variant === 'enclosed' && 'border-b border-border'
        )}
      >
        {items.map((item, index) => {
          const isActive = item.id === activeTab;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`tabpanel-${item.id}`}
              disabled={item.disabled}
              onClick={() => handleTabChange(item.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                'font-medium transition-colors flex items-center gap-2',
                'focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                sizeClasses[size],

                // Line variant
                variant === 'line' && [
                  'border-b-2 -mb-px',
                  isActive
                    ? 'border-accent text-accent'
                    : 'border-transparent text-text-subtle hover:text-text hover:border-border',
                ],

                // Pills variant
                variant === 'pills' && [
                  'rounded',
                  isActive
                    ? 'bg-background text-text shadow-sm'
                    : 'text-text-subtle hover:text-text hover:bg-background/50',
                ],

                // Enclosed variant
                variant === 'enclosed' && [
                  'border border-b-0 rounded-t -mb-px',
                  isActive
                    ? 'border-border bg-background text-text'
                    : 'border-transparent text-text-subtle hover:text-text hover:border-border',
                ]
              )}
              style={{
                fontSize: tokens.fontSize[size === 'sm' ? 'xs' : size === 'md' ? 'sm' : 'base'],
                fontWeight: tokens.fontWeight.medium,
              }}
            >
              {Icon && <Icon size={size === 'sm' ? 14 : size === 'md' ? 16 : 18} />}
              <span>{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className={cn(
                    'min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full text-[10px] font-semibold',
                    isActive
                      ? 'bg-accent text-white'
                      : 'bg-card border border-border text-text-subtle'
                  )}
                >
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Panel */}
      <div
        role="tabpanel"
        id={`tabpanel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="flex-1"
      >
        {activeContent}
      </div>
    </div>
  );
}
