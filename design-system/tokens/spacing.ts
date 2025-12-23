/**
 * Design System Spacing Tokens
 * Consistent spacing scale for layout and components
 */

export const spacing = {
  // Node dimensions
  node: {
    defaultWidth: 200,
    defaultMinHeight: 100,
    aiWidth: 280,
    aiHeight: 160,
    knowledgeSiloWidth: 320,
    knowledgeSiloMinHeight: 480,
    mlWidth: 280,
    mlHeight: 240,
    outputMinWidth: 320,
    outputMaxWidth: 600,
  },

  // Port sizes
  port: {
    size: 20, // 5 in Tailwind (w-5 h-5)
    offsetMultiplier: 30, // For multiple ports
  },

  // Z-index layers
  zIndex: {
    default: 1,
    node: 20,
    selectedNode: 30,
    modal: 50,
    dropdown: 40,
  },

  // Common padding/margin values
  padding: {
    xs: 'p-1',
    sm: 'p-2',
    md: 'p-3',
    lg: 'p-4',
    xl: 'p-6',
  },

  gap: {
    xs: 'gap-1',
    sm: 'gap-2',
    md: 'gap-3',
    lg: 'gap-4',
    xl: 'gap-6',
  },
} as const;
