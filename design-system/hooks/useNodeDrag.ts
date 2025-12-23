'use client';

import { useState, useCallback, useEffect, useRef } from 'react';

export interface UseNodeDragOptions {
  onPositionChange: (position: { x: number; y: number }) => void;
  currentPosition: { x: number; y: number };
  scale: number;
  isFrozen?: boolean;
  dragThreshold?: number;
}

export interface UseNodeDragReturn {
  isDragging: boolean;
  handleMouseDown: (e: React.MouseEvent) => void;
}

/**
 * Reusable hook for node dragging logic
 * Handles drag threshold, position updates, and cleanup
 */
export function useNodeDrag({
  onPositionChange,
  currentPosition,
  scale,
  isFrozen = false,
  dragThreshold = 5,
}: UseNodeDragOptions): UseNodeDragReturn {
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [dragThresholdStart, setDragThresholdStart] = useState<{ x: number; y: number } | null>(null);
  const dragTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      // Check if we should start dragging based on threshold
      if (!isDragging && dragThresholdStart) {
        const deltaX = Math.abs(e.clientX - dragThresholdStart.x);
        const deltaY = Math.abs(e.clientY - dragThresholdStart.y);

        if (deltaX > dragThreshold || deltaY > dragThreshold) {
          // Threshold met - start dragging
          setIsDragging(true);
          setDragStart({ x: e.clientX, y: e.clientY });
          return;
        }
      }

      if (!isDragging || !dragStart) return;

      const deltaX = (e.clientX - dragStart.x) / scale;
      const deltaY = (e.clientY - dragStart.y) / scale;

      // Use requestAnimationFrame for smoother updates
      requestAnimationFrame(() => {
        onPositionChange({
          x: currentPosition.x + deltaX,
          y: currentPosition.y + deltaY,
        });
      });

      setDragStart({ x: e.clientX, y: e.clientY });
    },
    [isDragging, dragStart, dragThresholdStart, scale, currentPosition, onPositionChange, dragThreshold]
  );

  const handleMouseUp = useCallback(() => {
    if (dragTimeoutRef.current) {
      clearTimeout(dragTimeoutRef.current);
      dragTimeoutRef.current = null;
    }
    setIsDragging(false);
    setDragStart(null);
    setDragThresholdStart(null);
  }, []);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (isFrozen) return;

      // Store initial position for threshold checking
      setDragThresholdStart({ x: e.clientX, y: e.clientY });
    },
    [isFrozen]
  );

  // Attach/detach event listeners
  useEffect(() => {
    if (isDragging || dragThresholdStart) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragThresholdStart, handleMouseMove, handleMouseUp]);

  return {
    isDragging,
    handleMouseDown,
  };
}
