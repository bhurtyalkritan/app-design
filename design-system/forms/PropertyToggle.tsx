'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface PropertyToggleProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  helperText?: string;
  disabled?: boolean;
}

export function PropertyToggle({
  label,
  value,
  onChange,
  helperText,
  disabled = false,
}: PropertyToggleProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex-1">
        <span className="text-sm text-slate-700 dark:text-slate-300">{label}</span>
        {helperText && (
          <p className="text-xs text-slate-400 mt-0.5">{helperText}</p>
        )}
      </div>
      <button
        onClick={() => !disabled && onChange(!value)}
        disabled={disabled}
        className={cn(
          'relative w-10 h-6 rounded-full transition-colors flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed',
          value ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'
        )}
      >
        <div
          className={cn(
            'absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform',
            value ? 'translate-x-5' : 'translate-x-1'
          )}
        />
      </button>
    </div>
  );
}
