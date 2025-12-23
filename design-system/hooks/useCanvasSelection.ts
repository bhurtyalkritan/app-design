'use client';

import { useState, useCallback, useRef } from 'react';

export interface SelectionBox {
  start: { x: number; y: number };
  end: { x: number; y: number };
}

export interface UseCanvasSelectionOptions<T extends { id: string; position: { x: number; y: number } }> {
  /** Reference to the canvas container element */
  containerRef: React.RefObject<HTMLDivElement | null>;
  /** Whether selection is disabled */
  disabled?: boolean;
  /** Current canvas offset */
  offset: { x: number; y: number };
  /** Current canvas scale */
  scale: number;
  /** Items that can be selected */
  items: T[];
  /** Function to get item dimensions */
  getItemDimensions: (item: T) => { width: number; height: number };
  /** Callback when items are selected */
  onSelect: (itemIds: string[]) => void;
}

export interface UseCanvasSelectionReturn {
  /** Current selection box in world coordinates (null if not selecting) */
  selectionBox: SelectionBox | null;
  /** Selection box in screen coordinates for rendering */
  selectionBoxScreen: SelectionBox | null;
  /** Start selection from mouse event */
  handleSelectionStart: (e: React.MouseEvent) => boolean;
  /** Update selection box during mouse move */
  handleSelectionMove: (e: React.MouseEvent) => void;
  /** End selection and apply to items */
  handleSelectionEnd: () => void;
  /** Whether currently drawing selection box */
  isSelecting: boolean;
}

/**
 * Reusable hook for canvas selection box logic
 * Handles drawing selection rectangle and finding items within it
 */
export function useCanvasSelection<T extends { id: string; position: { x: number; y: number } }>({
  containerRef,
  disabled = false,
  offset,
  scale,
  items,
  getItemDimensions,
  onSelect,
}: UseCanvasSelectionOptions<T>): UseCanvasSelectionReturn {
  const [selectionBox, setSelectionBox] = useState<SelectionBox | null>(null);
  const selectionBoxRef = useRef<SelectionBox | null>(null);

  const handleSelectionStart = useCallback(
    (e: React.MouseEvent): boolean => {
      if (disabled || !e.shiftKey) return false;

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return false;

      // Convert to world coordinates
      const worldX = (e.clientX - rect.left - offset.x) / scale;
      const worldY = (e.clientY - rect.top - offset.y) / scale;

      const newBox: SelectionBox = {
        start: { x: worldX, y: worldY },
        end: { x: worldX, y: worldY },
      };

      setSelectionBox(newBox);
      selectionBoxRef.current = newBox;
      e.preventDefault();
      return true;
    },
    [disabled, containerRef, offset, scale]
  );

  const handleSelectionMove = useCallback(
    (e: React.MouseEvent) => {
      if (!selectionBox) return;

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const worldX = (e.clientX - rect.left - offset.x) / scale;
      const worldY = (e.clientY - rect.top - offset.y) / scale;

      const updatedBox: SelectionBox = {
        ...selectionBox,
        end: { x: worldX, y: worldY },
      };

      setSelectionBox(updatedBox);
      selectionBoxRef.current = updatedBox;
    },
    [selectionBox, containerRef, offset, scale]
  );

  const handleSelectionEnd = useCallback(() => {
    const activeBox = selectionBoxRef.current || selectionBox;
    if (!activeBox) return;

    const { start, end } = activeBox;
    const minX = Math.min(start.x, end.x);
    const maxX = Math.max(start.x, end.x);
    const minY = Math.min(start.y, end.y);
    const maxY = Math.max(start.y, end.y);

    // Find items within selection box
    const selectedIds: string[] = [];
    items.forEach((item) => {
      const { width, height } = getItemDimensions(item);
      const itemRight = item.position.x + width;
      const itemBottom = item.position.y + height;

      // Check overlap
      if (
        item.position.x < maxX &&
        itemRight > minX &&
        item.position.y < maxY &&
        itemBottom > minY
      ) {
        selectedIds.push(item.id);
      }
    });

    if (selectedIds.length > 0) {
      onSelect(selectedIds);
    }

    setSelectionBox(null);
    selectionBoxRef.current = null;
  }, [selectionBox, items, getItemDimensions, onSelect]);

  // Convert to screen coordinates for rendering
  const selectionBoxScreen = selectionBox
    ? {
        start: {
          x: selectionBox.start.x * scale + offset.x,
          y: selectionBox.start.y * scale + offset.y,
        },
        end: {
          x: selectionBox.end.x * scale + offset.x,
          y: selectionBox.end.y * scale + offset.y,
        },
      }
    : null;

  return {
    selectionBox,
    selectionBoxScreen,
    handleSelectionStart,
    handleSelectionMove,
    handleSelectionEnd,
    isSelecting: !!selectionBox,
  };
}
