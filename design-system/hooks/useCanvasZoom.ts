'use client';

import { useCallback, useEffect, useRef } from 'react';

export interface UseCanvasZoomOptions {
  /** Reference to the canvas container element */
  containerRef: React.RefObject<HTMLDivElement | null>;
  /** Whether zooming is disabled */
  disabled?: boolean;
  /** Current scale */
  scale: number;
  /** Current offset */
  offset: { x: number; y: number };
  /** Minimum allowed scale */
  minScale?: number;
  /** Maximum allowed scale */
  maxScale?: number;
  /** Callback when scale changes */
  onScaleChange: (scale: number) => void;
  /** Callback when offset changes */
  onOffsetChange: (offset: { x: number; y: number }) => void;
}

export interface UseCanvasZoomReturn {
  /** Reset zoom to 100% and offset to origin */
  resetView: () => void;
  /** Fit view to show all content */
  zoomIn: () => void;
  /** Zoom out */
  zoomOut: () => void;
  /** Current scale percentage (0-100+) */
  scalePercentage: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Reusable hook for canvas zoom logic
 * Handles wheel zoom with pivot point, zoom in/out, and reset
 */
export function useCanvasZoom({
  containerRef,
  disabled = false,
  scale,
  offset,
  minScale = 0.1,
  maxScale = 3,
  onScaleChange,
  onOffsetChange,
}: UseCanvasZoomOptions): UseCanvasZoomReturn {
  const handleWheel = useCallback(
    (e: WheelEvent) => {
      if (disabled) return;

      e.preventDefault();

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      // Mouse position relative to canvas
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // World position before zoom
      const worldX = (mouseX - offset.x) / scale;
      const worldY = (mouseY - offset.y) / scale;

      // Calculate new scale
      const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
      const targetScale = clamp(scale * zoomFactor, minScale, maxScale);

      if (targetScale === scale) return;

      // Adjust offset to keep mouse point stationary
      const newOffsetX = mouseX - worldX * targetScale;
      const newOffsetY = mouseY - worldY * targetScale;

      onScaleChange(targetScale);
      onOffsetChange({ x: newOffsetX, y: newOffsetY });
    },
    [containerRef, disabled, scale, offset, minScale, maxScale, onScaleChange, onOffsetChange]
  );

  // Attach wheel event listener
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, [containerRef, handleWheel]);

  const resetView = useCallback(() => {
    const newScale = clamp(1, minScale, maxScale);
    onScaleChange(newScale);
    onOffsetChange({ x: 0, y: 0 });
  }, [minScale, maxScale, onScaleChange, onOffsetChange]);

  const zoomIn = useCallback(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) {
      onScaleChange(clamp(scale * 1.2, minScale, maxScale));
      return;
    }

    // Zoom centered on viewport
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const worldX = (centerX - offset.x) / scale;
    const worldY = (centerY - offset.y) / scale;

    const targetScale = clamp(scale * 1.2, minScale, maxScale);

    const newOffsetX = centerX - worldX * targetScale;
    const newOffsetY = centerY - worldY * targetScale;

    onScaleChange(targetScale);
    onOffsetChange({ x: newOffsetX, y: newOffsetY });
  }, [containerRef, scale, offset, minScale, maxScale, onScaleChange, onOffsetChange]);

  const zoomOut = useCallback(() => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) {
      onScaleChange(clamp(scale * 0.8, minScale, maxScale));
      return;
    }

    // Zoom centered on viewport
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const worldX = (centerX - offset.x) / scale;
    const worldY = (centerY - offset.y) / scale;

    const targetScale = clamp(scale * 0.8, minScale, maxScale);

    const newOffsetX = centerX - worldX * targetScale;
    const newOffsetY = centerY - worldY * targetScale;

    onScaleChange(targetScale);
    onOffsetChange({ x: newOffsetX, y: newOffsetY });
  }, [containerRef, scale, offset, minScale, maxScale, onScaleChange, onOffsetChange]);

  return {
    resetView,
    zoomIn,
    zoomOut,
    scalePercentage: Math.round(scale * 100),
  };
}
