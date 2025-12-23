'use client';

import React from 'react';
import { Node } from '@/types';
import { ColorScheme } from '../tokens/colors';
import { getNodeVariantClasses, getNodePositionStyle } from '../utils/nodeVariants';
import { ConnectionPorts } from './ConnectionPort';
import { NodeStatus, NodeStatusIndicator, NodeRecordCountBadge } from './NodeStatusIndicator';

export interface BaseNodeProps {
  node: Node;
  selected: boolean;
  isDragging: boolean;
  colorScheme: ColorScheme;
  width?: number | string;
  height?: number | string;
  minHeight?: number | string;
  children: React.ReactNode;

  // Port configuration
  showInputPorts?: boolean;
  showOutputPorts?: boolean;
  onInputPortMouseUp?: (e: React.MouseEvent) => void;
  onInputPortMouseEnter?: (e: React.MouseEvent) => void;
  onOutputPortMouseDown?: (e: React.MouseEvent) => void;

  // Drag handlers
  onMouseDown: (e: React.MouseEvent) => void;
  onDoubleClick?: (e: React.MouseEvent) => void;

  // Status indicators
  status?: NodeStatus;
  recordCount?: number;
  recordLabel?: string;

  // Additional props
  isFrozen?: boolean;
  className?: string;
  positioning?: 'absolute' | 'relative';
  style?: React.CSSProperties;
}

/**
 * Base Node Component
 * Provides consistent structure and behavior for all node types
 * Handles positioning, ports, status, and drag states
 */
export const BaseNode = React.forwardRef<HTMLDivElement, BaseNodeProps>(
  (
    {
      node,
      selected,
      isDragging,
      colorScheme,
      width = 200,
      height,
      minHeight = 100,
      children,
      showInputPorts = true,
      showOutputPorts = true,
      onInputPortMouseUp,
      onInputPortMouseEnter,
      onOutputPortMouseDown,
      onMouseDown,
      onDoubleClick,
      status,
      recordCount,
      recordLabel,
      isFrozen = false,
      className,
      positioning = 'absolute',
      style,
    },
    ref
  ) => {
    const nodeClasses = getNodeVariantClasses({
      colorScheme,
      selected,
      isDragging,
      isFrozen,
      positioning,
    });

    const baseStyle = positioning === 'absolute'
      ? getNodePositionStyle(node.position, width, height, minHeight)
      : { width, height, minHeight };
    const combinedStyle = {
      ...baseStyle,
      ...style,
    } as React.CSSProperties;

    const combinedClasses = className ? `${nodeClasses} ${className}` : nodeClasses;

    return (
      <div
        ref={ref}
        className={combinedClasses}
        style={combinedStyle}
        onMouseDown={onMouseDown}
        onDoubleClick={onDoubleClick}
      >
        {/* Input Ports */}
        {showInputPorts && node.inputs && node.inputs.length > 0 && (
          <ConnectionPorts
            ports={node.inputs}
            side="left"
            colorScheme={colorScheme}
            onMouseUp={onInputPortMouseUp}
            onMouseEnter={onInputPortMouseEnter}
          />
        )}

        {/* Output Ports */}
        {showOutputPorts && node.outputs && node.outputs.length > 0 && (
          <ConnectionPorts
            ports={node.outputs}
            side="right"
            colorScheme={colorScheme}
            onMouseDown={onOutputPortMouseDown}
          />
        )}

        {/* Status Indicator */}
        {status && status !== 'idle' && <NodeStatusIndicator status={status} />}

        {/* Record Count Badge */}
        {recordCount !== undefined && (
          <NodeRecordCountBadge count={recordCount} label={recordLabel} />
        )}

        {/* Node Content - No padding, children handle their own spacing like original */}
        {children}
      </div>
    );
  }
);

BaseNode.displayName = 'BaseNode';
