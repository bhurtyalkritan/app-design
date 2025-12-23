'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { ColorScheme } from '../tokens/colors';
import { getPortColorClasses } from '../utils/nodeVariants';

export interface ConnectionPortProps {
  side: 'left' | 'right';
  colorScheme: ColorScheme;
  title?: string;
  onMouseDown?: (e: React.MouseEvent) => void;
  onMouseUp?: (e: React.MouseEvent) => void;
  onMouseEnter?: (e: React.MouseEvent) => void;
  size?: 'sm' | 'md' | 'lg';
}

const portSizes = {
  sm: 'w-3 h-3',
  md: 'w-5 h-5', // Match original DefaultNode size
  lg: 'w-6 h-6',
} as const;

const portPositions = {
  left: 'left-0 top-1/2 -translate-y-1/2 -translate-x-1/2',
  right: 'right-0 top-1/2 -translate-y-1/2 translate-x-1/2',
} as const;

/**
 * Reusable connection port component
 * Handles both input and output ports with consistent styling
 */
export const ConnectionPort = React.forwardRef<HTMLButtonElement, ConnectionPortProps>(
  (
    {
      side,
      colorScheme,
      title,
      onMouseDown,
      onMouseUp,
      onMouseEnter,
      size = 'md',
    },
    ref
  ) => {
    // EXACTLY matching original DefaultNode port styling
    const isInput = side === 'left';
    const portBg = isInput ? 'bg-green-500' : 'bg-blue-500';
    const portRing = isInput ? 'hover:ring-green-400' : 'hover:ring-blue-400';

    return (
      <button
        ref={ref}
        className={cn(
          'connection-port',
          portPositions[side],
          portSizes[size],
          portBg,
          'rounded-full border-2 border-white shadow-md',
          'hover:scale-150 hover:ring-2',
          portRing,
          'transition-all cursor-pointer z-20'
        )}
        title={title}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseEnter={onMouseEnter}
      />
    );
  }
);

ConnectionPort.displayName = 'ConnectionPort';

export interface ConnectionPortsProps {
  ports: string[];
  side: 'left' | 'right';
  colorScheme: ColorScheme;
  onMouseDown?: (e: React.MouseEvent) => void;
  onMouseUp?: (e: React.MouseEvent) => void;
  onMouseEnter?: (e: React.MouseEvent) => void;
  offsetMultiplier?: number;
}

/**
 * Multiple connection ports component
 * Renders multiple ports with proper spacing
 */
export const ConnectionPorts = React.forwardRef<HTMLDivElement, ConnectionPortsProps>(
  (
    {
      ports,
      side,
      colorScheme,
      onMouseDown,
      onMouseUp,
      onMouseEnter,
      offsetMultiplier = 30, // Match original DefaultNode spacing
    },
    ref
  ) => {
    if (!ports || ports.length === 0) return null;

    return (
      <div
        ref={ref}
        className={cn(
          'absolute flex flex-col gap-3 pointer-events-none',
          side === 'left' ? 'left-0' : 'right-0',
          'top-1/2 -translate-y-1/2'
        )}
      >
        {ports.map((port, index) => {
          const offsetY =
            ports.length === 1
              ? 0
              : (index - (ports.length - 1) / 2) * offsetMultiplier;

          return (
            <div
              key={port}
              className="relative pointer-events-auto"
              style={{ transform: `translateY(${offsetY}px)` }}
            >
              <ConnectionPort
                side={side}
                colorScheme={colorScheme}
                title={`${side === 'left' ? 'Input' : 'Output'}: ${port}`}
                onMouseDown={onMouseDown}
                onMouseUp={onMouseUp}
                onMouseEnter={onMouseEnter}
              />
              {/* Port labels - hidden for notebook simplicity */}
            </div>
          );
        })}
      </div>
    );
  }
);

ConnectionPorts.displayName = 'ConnectionPorts';
