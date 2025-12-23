'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2, CheckCircle, AlertCircle, Clock } from 'lucide-react';

export type NodeStatus = 'idle' | 'running' | 'completed' | 'error';

export interface NodeStatusIndicatorProps {
  status: NodeStatus;
  className?: string;
}

const statusConfig = {
  idle: {
    icon: Clock,
    bgColor: 'bg-gray-500',
    animate: false,
  },
  running: {
    icon: Loader2,
    bgColor: 'bg-yellow-500',
    animate: true,
  },
  completed: {
    icon: CheckCircle,
    bgColor: 'bg-green-500',
    animate: false,
  },
  error: {
    icon: AlertCircle,
    bgColor: 'bg-red-500',
    animate: true,
  },
} as const;

/**
 * Node status indicator badge
 * Shows execution state with appropriate icon and animation
 */
export const NodeStatusIndicator = React.forwardRef<HTMLDivElement, NodeStatusIndicatorProps>(
  ({ status, className }, ref) => {
    const config = statusConfig[status];
    const Icon = config.icon;

    return (
      <div
        ref={ref}
        className={cn(
          'absolute -top-2 -right-2 z-30',
          'w-6 h-6 rounded-full flex items-center justify-center shadow-lg',
          config.bgColor,
          config.animate && 'animate-pulse',
          className
        )}
      >
        <Icon
          size={14}
          className={cn('text-white', status === 'running' && 'animate-spin')}
        />
      </div>
    );
  }
);

NodeStatusIndicator.displayName = 'NodeStatusIndicator';

export interface NodeRecordCountBadgeProps {
  count: number | string;
  label?: string;
  className?: string;
}

/**
 * Record count badge for nodes
 * Shows data record/row counts
 */
export const NodeRecordCountBadge = React.forwardRef<
  HTMLDivElement,
  NodeRecordCountBadgeProps
>(({ count, label = 'rows', className }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'absolute -top-8 left-0 right-0 flex justify-center z-20',
        className
      )}
    >
      <div className="bg-blue-500 text-white text-xs px-2 py-1 rounded shadow-lg font-mono">
        {typeof count === 'number'
          ? `${count.toLocaleString()} ${label}`
          : count}
      </div>
    </div>
  );
});

NodeRecordCountBadge.displayName = 'NodeRecordCountBadge';
