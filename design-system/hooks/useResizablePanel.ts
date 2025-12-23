'use client';

import { useState, useCallback, useEffect, useRef } from 'react';

export interface ResizableConfig {
  /** Minimum size in pixels */
  min: number;
  /** Maximum size in pixels */
  max: number;
  /** Initial size in pixels */
  initial: number;
  /** Direction of resize */
  direction: 'horizontal' | 'vertical';
}

export interface UseResizablePanelOptions {
  /** Configuration for the resizable dimension */
  config: ResizableConfig;
  /** Reference to the container element (for vertical resizing) */
  containerRef?: React.RefObject<HTMLElement | null>;
}

export interface UseResizablePanelReturn {
  /** Current size in pixels */
  size: number;
  /** Set size directly */
  setSize: (size: number) => void;
  /** Whether currently resizing */
  isResizing: boolean;
  /** Start resizing from mouse position */
  startResize: () => void;
  /** Props for the resize handle element */
  resizeHandleProps: {
    onMouseDown: () => void;
    className: string;
    style: React.CSSProperties;
  };
}

/**
 * Reusable hook for resizable panels
 * Handles resize state, mouse events, and clamping
 */
export function useResizablePanel({
  config,
  containerRef,
}: UseResizablePanelOptions): UseResizablePanelReturn {
  const [size, setSize] = useState(config.initial);
  const [isResizing, setIsResizing] = useState(false);
  const startPositionRef = useRef(0);
  const startSizeRef = useRef(0);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isResizing) return;

      let newSize: number;

      if (config.direction === 'horizontal') {
        // For horizontal, we track mouse X position
        const delta = e.clientX - startPositionRef.current;
        newSize = startSizeRef.current + delta;
      } else {
        // For vertical, we track mouse Y position
        if (containerRef?.current) {
          const rect = containerRef.current.getBoundingClientRect();
          newSize = e.clientY - rect.top;
        } else {
          const delta = e.clientY - startPositionRef.current;
          newSize = startSizeRef.current + delta;
        }
      }

      // Clamp to min/max
      setSize(Math.max(config.min, Math.min(config.max, newSize)));
    },
    [isResizing, config.direction, config.min, config.max, containerRef]
  );

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
  }, []);

  const startResize = useCallback(() => {
    setIsResizing(true);
    startSizeRef.current = size;
  }, [size]);

  // Attach event listeners during resize
  useEffect(() => {
    if (isResizing) {
      const captureStart = (e: MouseEvent) => {
        startPositionRef.current = config.direction === 'horizontal' ? e.clientX : e.clientY;
      };
      
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      // Capture initial position
      const initialCapture = (e: MouseEvent) => {
        startPositionRef.current = config.direction === 'horizontal' ? e.clientX : e.clientY;
        document.removeEventListener('mousemove', initialCapture);
      };
      document.addEventListener('mousemove', initialCapture, { once: true });

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isResizing, handleMouseMove, handleMouseUp, config.direction]);

  const handleClassName = config.direction === 'horizontal' 
    ? 'w-1 cursor-col-resize'
    : 'h-1 cursor-row-resize';

  return {
    size,
    setSize,
    isResizing,
    startResize,
    resizeHandleProps: {
      onMouseDown: startResize,
      className: `${handleClassName} transition-colors ${isResizing ? 'bg-blue-500' : 'bg-gray-700 hover:bg-blue-500'}`,
      style: {},
    },
  };
}

/**
 * Hook for managing multiple resizable sections in a container
 */
export interface SectionConfig {
  id: string;
  minHeight: number;
  initialHeight: number;
  collapsed: boolean;
}

export interface UseResizableSectionsOptions {
  sections: SectionConfig[];
  containerRef: React.RefObject<HTMLElement | null>;
}

export interface UseResizableSectionsReturn {
  /** Heights for each section by ID */
  heights: Record<string, number>;
  /** Set height for a section */
  setHeight: (id: string, height: number) => void;
  /** Collapsed state for each section */
  collapsed: Record<string, boolean>;
  /** Toggle collapsed state */
  toggleCollapsed: (id: string) => void;
  /** Set collapsed state */
  setCollapsed: (id: string, collapsed: boolean) => void;
  /** Get resize handle props for section divider */
  getResizeHandleProps: (afterSectionId: string) => {
    onMouseDown: () => void;
    className: string;
  };
  /** Whether any section is being resized */
  isResizing: boolean;
}

export function useResizableSections({
  sections: initialSections,
  containerRef,
}: UseResizableSectionsOptions): UseResizableSectionsReturn {
  const [heights, setHeights] = useState<Record<string, number>>(() => {
    const h: Record<string, number> = {};
    initialSections.forEach(s => { h[s.id] = s.initialHeight; });
    return h;
  });

  const [collapsed, setCollapsedState] = useState<Record<string, boolean>>(() => {
    const c: Record<string, boolean> = {};
    initialSections.forEach(s => { c[s.id] = s.collapsed; });
    return c;
  });

  const [resizingSection, setResizingSection] = useState<string | null>(null);

  const setHeight = useCallback((id: string, height: number) => {
    setHeights(prev => ({ ...prev, [id]: height }));
  }, []);

  const toggleCollapsed = useCallback((id: string) => {
    setCollapsedState(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const setCollapsed = useCallback((id: string, isCollapsed: boolean) => {
    setCollapsedState(prev => ({ ...prev, [id]: isCollapsed }));
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!resizingSection || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const section = initialSections.find(s => s.id === resizingSection);
      if (!section) return;

      // Calculate available space for this section
      const mouseY = e.clientY - rect.top;
      
      // Find section index and calculate offset
      const sectionIndex = initialSections.findIndex(s => s.id === resizingSection);
      let offset = 0;
      for (let i = 0; i < sectionIndex; i++) {
        if (!collapsed[initialSections[i].id]) {
          offset += heights[initialSections[i].id] || 0;
        }
      }

      const newHeight = Math.max(section.minHeight, mouseY - offset);
      setHeight(resizingSection, newHeight);
    },
    [resizingSection, containerRef, initialSections, collapsed, heights, setHeight]
  );

  const handleMouseUp = useCallback(() => {
    setResizingSection(null);
  }, []);

  useEffect(() => {
    if (resizingSection) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [resizingSection, handleMouseMove, handleMouseUp]);

  const getResizeHandleProps = useCallback(
    (afterSectionId: string) => ({
      onMouseDown: () => setResizingSection(afterSectionId),
      className: `h-1 cursor-row-resize transition-colors ${
        resizingSection === afterSectionId ? 'bg-blue-500' : 'hover:bg-blue-500'
      }`,
    }),
    [resizingSection]
  );

  return {
    heights,
    setHeight,
    collapsed,
    toggleCollapsed,
    setCollapsed,
    getResizeHandleProps,
    isResizing: !!resizingSection,
  };
}
