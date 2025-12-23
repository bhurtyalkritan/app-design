'use client';

import { useState, useCallback } from 'react';

export interface ConnectionPort {
  side: 'top' | 'right' | 'bottom' | 'left' | 'default';
  index?: number;
}

export interface ConnectionContext {
  nodeId: string;
  position: { x: number; y: number };
  port?: string;
}

export interface UseCanvasConnectionsOptions {
  /** Callback to add a connector */
  onAddConnector: (connector: any) => void;
  /** Function to get current nodes snapshot */
  getNodes: () => any[];
  /** Function to get current connectors snapshot */
  getConnectors: () => any[];
  /** Function to generate unique IDs */
  generateId: () => string;
}

export interface UseCanvasConnectionsReturn {
  /** Current connection context (source node being connected) */
  connecting: ConnectionContext | null;
  /** Current temporary line endpoint */
  tempLine: { x: number; y: number; snapped?: boolean } | null;
  /** Whether a connection was just made */
  connectionMade: boolean;
  /** Start a new connection from a node */
  startConnection: (nodeId: string, position: { x: number; y: number }, port?: string) => void;
  /** Update temp line position (during mouse move) */
  updateTempLine: (position: { x: number; y: number; snapped?: boolean }) => void;
  /** Complete connection to target node */
  endConnection: (targetNodeId: string, targetPort?: string) => boolean;
  /** Cancel current connection */
  cancelConnection: () => void;
  /** Clear connection state */
  clearConnectionState: () => void;
  /** Set connection made flag */
  setConnectionMade: (made: boolean) => void;
}

/**
 * Parse port string that may be in format "side-index" (e.g., "top-2")
 */
function parsePort(port?: string): ConnectionPort {
  if (!port) return { side: 'default', index: undefined };
  const parts = port.split('-');
  if (parts.length === 2) {
    const index = parseInt(parts[1], 10);
    return {
      side: parts[0] as ConnectionPort['side'],
      index: isNaN(index) ? undefined : index,
    };
  }
  return { side: port as ConnectionPort['side'], index: undefined };
}

const STANDARD_PORTS = ['top', 'right', 'bottom', 'left', 'default'];

/**
 * Reusable hook for canvas connection logic
 * Handles connection creation, validation, and finalization
 */
export function useCanvasConnections({
  onAddConnector,
  getNodes,
  getConnectors,
  generateId,
}: UseCanvasConnectionsOptions): UseCanvasConnectionsReturn {
  const [connecting, setConnecting] = useState<ConnectionContext | null>(null);
  const [tempLine, setTempLine] = useState<{ x: number; y: number; snapped?: boolean } | null>(null);
  const [connectionMade, setConnectionMade] = useState(false);

  const startConnection = useCallback(
    (nodeId: string, position: { x: number; y: number }, port?: string) => {
      setConnecting({ nodeId, position, port: port || 'default' });
      setConnectionMade(false);
      setTempLine({ x: position.x, y: position.y, snapped: false });
    },
    []
  );

  const updateTempLine = useCallback(
    (position: { x: number; y: number; snapped?: boolean }) => {
      setTempLine(position);
    },
    []
  );

  const endConnection = useCallback(
    (targetNodeId: string, targetPort?: string): boolean => {
      if (!connecting) {
        console.error('❌ endConnection: No active connection context');
        return false;
      }

      if (connecting.nodeId === targetNodeId) {
        console.warn('❌ endConnection: Cannot connect node to itself');
        return false;
      }

      const nodes = getNodes();
      const connectors = getConnectors();

      const fromNode = nodes.find((n: any) => n.id === connecting.nodeId);
      const toNode = nodes.find((n: any) => n.id === targetNodeId);

      if (!fromNode || !toNode) {
        console.error('❌ endConnection: Attempted to connect non-existent nodes');
        return false;
      }

      const fromPortParsed = parsePort(connecting.port);
      const toPortParsed = parsePort(targetPort);
      const fromPort = fromPortParsed.side;
      const toPort = toPortParsed.side;

      // Validate port direction (output to output or input to input)
      if (STANDARD_PORTS.includes(fromPort) && STANDARD_PORTS.includes(toPort)) {
        if (fromPort === 'right' && toPort === 'right') {
          console.warn('❌ endConnection: Output to output connection blocked');
          return false;
        }
        if (fromPort === 'left' && toPort === 'left') {
          console.warn('❌ endConnection: Input to input connection blocked');
          return false;
        }
      }

      // Handle circuit nodes
      if (fromNode.type === 'circuit' || toNode.type === 'circuit') {
        const {
          validateCircuitConnection,
          createCircuitConnectionMetadata,
          getOptimalCircuitPort,
        } = require('@/lib/circuitConnectionValidator');

        let fromPortId = STANDARD_PORTS.includes(fromPort) ? undefined : fromPort;
        let toPortId = STANDARD_PORTS.includes(toPort) ? undefined : toPort;

        if (fromNode.type === 'circuit' && !fromPortId) {
          fromPortId = getOptimalCircuitPort(fromNode, true, connectors);
        }
        if (toNode.type === 'circuit' && !toPortId) {
          toPortId = getOptimalCircuitPort(toNode, false, connectors);
        }

        const validation = validateCircuitConnection(fromNode, toNode, fromPortId, toPortId);

        if (!validation.valid) {
          console.warn('❌ endConnection: Circuit validation failed', validation.error);
          alert(validation.error || 'Invalid circuit connection');
          return false;
        }

        const metadata = createCircuitConnectionMetadata(fromNode, toNode, fromPortId, toPortId);

        const newConnector = {
          id: generateId(),
          fromNode: connecting.nodeId,
          toNode: targetNodeId,
          fromPort: fromPortId || fromPort,
          toPort: toPortId || toPort,
          createdAt: new Date().toISOString(),
          metadata,
          style: {
            style: 'circuit' as const,
            circuitColor: metadata.fromPort?.isBus ? '#06b6d4' : '#ef4444',
            circuitGlowColor: metadata.fromPort?.isBus ? 'rgba(6, 182, 212, 0.3)' : 'rgba(239, 68, 68, 0.3)',
            width: metadata.fromPort?.isBus ? 2 : 1.5,
          },
        };

        onAddConnector(newConnector);
        setConnectionMade(true);
        setConnecting(null);
        setTempLine(null);
        return true;
      }

      // Standard connector
      const newConnector = {
        id: generateId(),
        fromNode: connecting.nodeId,
        toNode: targetNodeId,
        fromPort: fromPort,
        toPort: toPort,
        fromPortIndex: fromPortParsed.index,
        toPortIndex: toPortParsed.index,
        createdAt: new Date().toISOString(),
        style: {
          lineType: 'solid' as const,
          color: 'rgba(111, 163, 255, 0.6)',
          width: 2,
        },
      };

      onAddConnector(newConnector);
      setConnectionMade(true);
      setConnecting(null);
      setTempLine(null);
      return true;
    },
    [connecting, getNodes, getConnectors, generateId, onAddConnector]
  );

  const cancelConnection = useCallback(() => {
    setConnecting(null);
    setTempLine(null);
    setConnectionMade(false);
  }, []);

  const clearConnectionState = useCallback(() => {
    setConnecting(null);
    setTempLine(null);
    setConnectionMade(false);
  }, []);

  return {
    connecting,
    tempLine,
    connectionMade,
    startConnection,
    updateTempLine,
    endConnection,
    cancelConnection,
    clearConnectionState,
    setConnectionMade,
  };
}
