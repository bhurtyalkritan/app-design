'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface PropertyInputProps {
  label?: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: 'text' | 'number' | 'url' | 'color' | 'email';
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  prefix?: string;
  helperText?: string;
  disabled?: boolean;
}

export function PropertyInput({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  min,
  max,
  step,
  suffix,
  prefix,
  helperText,
  disabled = false,
}: PropertyInputProps) {
  return (
    <div>
      {label && (
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative flex">
        {prefix && (
          <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-sm">
            {prefix}
          </span>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          className={cn(
            "flex-1 px-3 py-2 text-sm border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow disabled:opacity-50 disabled:cursor-not-allowed",
            prefix ? '' : 'rounded-l-lg',
            suffix ? '' : 'rounded-r-lg'
          )}
        />
        {suffix && (
          <span className="inline-flex items-center px-3 rounded-r-lg border border-l-0 border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-sm">
            {suffix}
          </span>
        )}
      </div>
      {helperText && (
        <p className="mt-1 text-xs text-slate-400">{helperText}</p>
      )}
    </div>
  );
}
