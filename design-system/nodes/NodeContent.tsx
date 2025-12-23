/**
 * Node Content Components
 * Reusable components for rendering node body content
 */

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface NodeBodyProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Standard node body container with consistent padding
 */
export const NodeBody = React.forwardRef<HTMLDivElement, NodeBodyProps>(
  ({ children, className }, ref) => {
    return (
      <div ref={ref} className={cn('p-3 space-y-2', className)}>
        {children}
      </div>
    );
  }
);

NodeBody.displayName = 'NodeBody';

export interface NodeFieldProps {
  label?: string;
  value: string | number;
  mono?: boolean;
  truncate?: boolean;
  className?: string;
}

/**
 * Single field display (label: value)
 */
export const NodeField = React.forwardRef<HTMLDivElement, NodeFieldProps>(
  ({ label, value, mono = false, truncate = true, className }, ref) => {
    return (
      <div ref={ref} className={cn('text-xs text-white/60', className)}>
        {label && <span className="text-white/40">{label}: </span>}
        <span
          className={cn(
            'text-white/70',
            mono && 'font-mono',
            truncate && 'truncate block'
          )}
        >
          {value}
        </span>
      </div>
    );
  }
);

NodeField.displayName = 'NodeField';

export interface NodeMetadataProps {
  items: Array<{ label: string; value: string | number }>;
  className?: string;
}

/**
 * Multiple metadata items in a compact layout
 */
export const NodeMetadata = React.forwardRef<HTMLDivElement, NodeMetadataProps>(
  ({ items, className }, ref) => {
    return (
      <div ref={ref} className={cn('space-y-1', className)}>
        {items.map((item, index) => (
          <div key={index} className="text-[10px] text-white/40">
            {item.label}: <span className="text-white/60">{item.value}</span>
          </div>
        ))}
      </div>
    );
  }
);

NodeMetadata.displayName = 'NodeMetadata';

export interface NodePortCountProps {
  inputCount: number;
  outputCount: number;
  className?: string;
}

/**
 * Input/output port count footer
 */
export const NodePortCount = React.forwardRef<HTMLDivElement, NodePortCountProps>(
  ({ inputCount, outputCount, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex justify-between text-[10px] text-white/40',
          'pt-2 border-t border-white/10',
          className
        )}
      >
        <span>{inputCount} in</span>
        <span>{outputCount} out</span>
      </div>
    );
  }
);

NodePortCount.displayName = 'NodePortCount';

export interface NodeBadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info';
  className?: string;
}

/**
 * Small badge for status or metadata
 */
export const NodeBadge = React.forwardRef<HTMLDivElement, NodeBadgeProps>(
  ({ children, variant = 'info', className }, ref) => {
    const variantClasses = {
      success: 'text-green-400 bg-green-500/10',
      warning: 'text-yellow-400 bg-yellow-500/10',
      error: 'text-red-400 bg-red-500/10',
      info: 'text-blue-400 bg-blue-500/10',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium',
          variantClasses[variant],
          className
        )}
      >
        {children}
      </div>
    );
  }
);

NodeBadge.displayName = 'NodeBadge';

export interface NodeCodeBlockProps {
  code: string;
  language?: string;
  maxLines?: number;
  className?: string;
}

/**
 * Code snippet display
 */
export const NodeCodeBlock = React.forwardRef<HTMLDivElement, NodeCodeBlockProps>(
  ({ code, language, maxLines = 3, className }, ref) => {
    const lines = code.split('\n').slice(0, maxLines);
    const hasMore = code.split('\n').length > maxLines;

    return (
      <div
        ref={ref}
        className={cn(
          'bg-black/30 rounded px-2 py-1 text-[10px] font-mono text-white/70',
          className
        )}
      >
        {language && (
          <div className="text-[9px] text-white/40 mb-1">{language}</div>
        )}
        {lines.map((line, i) => (
          <div key={i} className="truncate">
            {line || '\u00A0'}
          </div>
        ))}
        {hasMore && <div className="text-white/40 mt-1">...</div>}
      </div>
    );
  }
);

NodeCodeBlock.displayName = 'NodeCodeBlock';
