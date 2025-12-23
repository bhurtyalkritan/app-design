'use client';

import React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface PropertyColorPickerProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  presets?: string[];
  disabled?: boolean;
}

export function PropertyColorPicker({
  label,
  value,
  onChange,
  presets = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'],
  disabled = false,
}: PropertyColorPickerProps) {
  return (
    <div>
      {label && (
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
          {label}
        </label>
      )}
      <div className="space-y-2">
        <div className="flex gap-2">
          <input
            type="color"
            value={value || '#000000'}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="#000000"
            disabled={disabled}
            className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {presets.map((color) => (
            <button
              key={color}
              onClick={() => onChange(color)}
              disabled={disabled}
              className={cn(
                'w-6 h-6 rounded-md border-2 transition-transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed',
                value === color ? 'border-blue-500 ring-2 ring-blue-200' : 'border-transparent'
              )}
              style={{ backgroundColor: color }}
              title={color}
              type="button"
            />
          ))}
          <button
            onClick={() => onChange('')}
            disabled={disabled}
            className="w-6 h-6 rounded-md border border-slate-300 dark:border-slate-600 flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
            title="Clear"
            type="button"
          >
            <X size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
