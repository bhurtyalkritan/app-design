'use client';

import { useState, useCallback, useRef } from 'react';

export interface UseCanvasPanningOptions {
  /** Whether panning is disabled */
  disabled?: boolean;
  /** Current canvas offset */
  offset: { x: number; y: number };
  /** Callback when offset changes */
  onOffsetChange: (offset: { x: number; y: number }) => void;
}

export interface UseCanvasPanningReturn {
  /** Whether currently panning */
  isPanning: boolean;
  /** Mouse down handler to start panning */
  handlePanStart: (e: React.MouseEvent) => void;
  /** Mouse move handler during panning */
  handlePanMove: (e: React.MouseEvent) => void;
  /** Mouse up handler to end panning */
  handlePanEnd: () => void;
  /** Cursor style based on panning state */
  panCursor: 'grab' | 'grabbing';
}

/**
 * Reusable hook for canvas panning logic
 * Handles panning state, mouse events, and offset updates
 */
export function useCanvasPanning({
  disabled = false,
  offset,
  onOffsetChange,
}: UseCanvasPanningOptions): UseCanvasPanningReturn {
  const [isPanning, setIsPanning] = useState(false);
  const lastPanPointRef = useRef<{ x: number; y: number } | null>(null);

  const handlePanStart = useCallback(
    (e: React.MouseEvent) => {
      if (disabled || e.button !== 0) return;

      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      // Don't start panning if interacting with interactive elements
      const interactedWithNode = target.closest('.node-card');
      const interactedWithButton = target.closest('button, [role="button"]');
      const interactedWithInput = target.closest('input, textarea, select, [contenteditable="true"]');
      const interactedWithConnector = target.closest('[data-connector-element="true"]');

      if (interactedWithNode || interactedWithButton || interactedWithInput || interactedWithConnector) {
        return;
      }

      const isCanvasBackground =
        e.target === e.currentTarget ||
        target.id === 'canvas-container' ||
        target.classList.contains('canvas-transform-wrapper');

      if (!isCanvasBackground) return;

      // Don't start panning if shift is held (selection mode)
      if (e.shiftKey) return;

      setIsPanning(true);
      lastPanPointRef.current = { x: e.clientX, y: e.clientY };
      e.preventDefault();
    },
    [disabled]
  );

  const handlePanMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isPanning || !lastPanPointRef.current || disabled) return;

      const deltaX = e.clientX - lastPanPointRef.current.x;
      const deltaY = e.clientY - lastPanPointRef.current.y;

      onOffsetChange({
        x: offset.x + deltaX,
        y: offset.y + deltaY,
      });

      lastPanPointRef.current = { x: e.clientX, y: e.clientY };
    },
    [isPanning, offset, onOffsetChange, disabled]
  );

  const handlePanEnd = useCallback(() => {
    if (isPanning) {
      setIsPanning(false);
      lastPanPointRef.current = null;
    }
  }, [isPanning]);

  return {
    isPanning,
    handlePanStart,
    handlePanMove,
    handlePanEnd,
    panCursor: isPanning ? 'grabbing' : 'grab',
  };
}
