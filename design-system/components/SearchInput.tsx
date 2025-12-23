'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Search, X } from 'lucide-react';

export interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  onClear?: () => void;
  showClearButton?: boolean;
}

/**
 * SearchInput Component
 * Input field with search icon and optional clear button
 */
export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ onClear, showClearButton = true, className, value, ...props }, ref) => {
    const hasValue = value !== undefined && value !== '';

    return (
      <div className="relative">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-subtle pointer-events-none"
        />
        <input
          ref={ref}
          type="text"
          value={value}
          className={cn(
            'w-full bg-background/60 border border-border/30 rounded-lg pl-9 pr-3 py-2 text-xs text-text placeholder:text-text-subtle/60',
            'focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-transparent',
            'transition-all',
            showClearButton && hasValue && 'pr-9',
            className
          )}
          {...props}
        />
        {showClearButton && hasValue && onClear && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-subtle hover:text-text transition-colors"
            title="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>
    );
  }
);

SearchInput.displayName = 'SearchInput';
