/**
 * Color Utility Classes
 * Predefined className combinations for colors, backgrounds, borders, and shadows
 */

// ======================
// Background Colors
// ======================

export const bg = {
  // Base backgrounds
  primary: 'bg-background',
  secondary: 'bg-background-secondary',
  muted: 'bg-muted',
  accent: 'bg-accent',
  
  // Status backgrounds
  success: 'bg-green-500/10',
  warning: 'bg-yellow-500/10',
  error: 'bg-red-500/10',
  info: 'bg-blue-500/10',
  
  // Node type backgrounds
  dataset: 'bg-blue-500/10',
  filter: 'bg-yellow-500/10',
  join: 'bg-green-500/10',
  api: 'bg-red-500/10',
  code: 'bg-cyan-500/10',
  ml: 'bg-pink-500/10',
  ai: 'bg-violet-500/10',
  
  // Opacity variants
  transparent: 'bg-transparent',
  translucent: 'bg-background/60',
  semiTranslucent: 'bg-background/80',
  
  // Hover states
  hover: {
    primary: 'hover:bg-background-secondary',
    secondary: 'hover:bg-background',
    muted: 'hover:bg-muted/80',
    accent: 'hover:bg-accent/80',
  }
} as const;

// ======================
// Border Colors & Styles
// ======================

export const border = {
  // Border widths
  none: 'border-0',
  thin: 'border',
  medium: 'border-2',
  thick: 'border-4',
  
  // Border colors
  default: 'border-border',
  muted: 'border-border/30',
  accent: 'border-accent',
  transparent: 'border-transparent',
  
  // Status borders
  success: 'border-green-400',
  warning: 'border-yellow-400',
  error: 'border-red-400',
  info: 'border-blue-400',
  
  // Node type borders
  dataset: 'border-blue-400',
  filter: 'border-yellow-400',
  join: 'border-green-400',
  api: 'border-red-400',
  code: 'border-cyan-400',
  ml: 'border-pink-400',
  ai: 'border-violet-400',
  
  // Border styles
  solid: 'border-solid',
  dashed: 'border-dashed',
  dotted: 'border-dotted',
  
  // Border sides
  top: 'border-t',
  right: 'border-r',
  bottom: 'border-b',
  left: 'border-l',
  x: 'border-x',
  y: 'border-y',
  
  // Rounded corners
  rounded: {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
  },
  
  // Common patterns
  card: 'border border-border rounded-lg',
  input: 'border border-border rounded-md',
  button: 'border border-border rounded-md',
  panel: 'border border-border/30 rounded-lg',
} as const;

// ======================
// Shadows
// ======================

export const shadow = {
  none: 'shadow-none',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  '2xl': 'shadow-2xl',
  inner: 'shadow-inner',
  
  // Colored shadows
  colored: {
    blue: 'shadow-lg shadow-blue-500/20',
    green: 'shadow-lg shadow-green-500/20',
    red: 'shadow-lg shadow-red-500/20',
    yellow: 'shadow-lg shadow-yellow-500/20',
    purple: 'shadow-lg shadow-purple-500/20',
    pink: 'shadow-lg shadow-pink-500/20',
  },
  
  // Glow effects
  glow: {
    sm: 'shadow-lg shadow-accent/20',
    md: 'shadow-xl shadow-accent/30',
    lg: 'shadow-2xl shadow-accent/40',
  }
} as const;

// ======================
// Gradients
// ======================

export const gradient = {
  // Direction
  to: {
    t: 'bg-gradient-to-t',
    tr: 'bg-gradient-to-tr',
    r: 'bg-gradient-to-r',
    br: 'bg-gradient-to-br',
    b: 'bg-gradient-to-b',
    bl: 'bg-gradient-to-bl',
    l: 'bg-gradient-to-l',
    tl: 'bg-gradient-to-tl',
  },
  
  // Predefined gradients
  blue: 'bg-gradient-to-r from-blue-500 to-cyan-500',
  green: 'bg-gradient-to-r from-green-500 to-emerald-500',
  purple: 'bg-gradient-to-r from-purple-500 to-pink-500',
  orange: 'bg-gradient-to-r from-orange-500 to-red-500',
  
  // Subtle gradients
  subtle: {
    blue: 'bg-gradient-to-b from-blue-500/5 to-transparent',
    green: 'bg-gradient-to-b from-green-500/5 to-transparent',
    purple: 'bg-gradient-to-b from-purple-500/5 to-transparent',
  }
} as const;

// ======================
// Opacity
// ======================

export const opacity = {
  0: 'opacity-0',
  5: 'opacity-5',
  10: 'opacity-10',
  20: 'opacity-20',
  25: 'opacity-25',
  30: 'opacity-30',
  40: 'opacity-40',
  50: 'opacity-50',
  60: 'opacity-60',
  70: 'opacity-70',
  75: 'opacity-75',
  80: 'opacity-80',
  90: 'opacity-90',
  95: 'opacity-95',
  100: 'opacity-100',
  
  // Hover states
  hover: {
    50: 'hover:opacity-50',
    75: 'hover:opacity-75',
    100: 'hover:opacity-100',
  }
} as const;

// ======================
// Blur
// ======================

export const blur = {
  none: 'blur-none',
  sm: 'blur-sm',
  md: 'blur-md',
  lg: 'blur-lg',
  xl: 'blur-xl',
  '2xl': 'blur-2xl',
  '3xl': 'blur-3xl',
  
  // Backdrop blur
  backdrop: {
    none: 'backdrop-blur-none',
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg',
    xl: 'backdrop-blur-xl',
  }
} as const;

// ======================
// Common Color Patterns
// ======================

export const colorPattern = {
  // Card styles
  card: {
    default: 'bg-background border border-border',
    hover: 'bg-background border border-border hover:border-accent hover:shadow-lg transition-all',
    selected: 'bg-background border-2 border-accent shadow-lg',
  },
  
  // Button styles
  button: {
    primary: 'bg-accent text-white hover:bg-accent/90',
    secondary: 'bg-background border border-border hover:bg-background-secondary',
    ghost: 'bg-transparent hover:bg-background-secondary',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  },
  
  // Input styles
  input: {
    default: 'bg-background/60 border border-border focus:border-accent',
    error: 'bg-background/60 border border-red-400 focus:border-red-500',
    success: 'bg-background/60 border border-green-400 focus:border-green-500',
  },
  
  // Node styles
  node: {
    default: 'bg-background/95 border border-border shadow-md',
    selected: 'bg-background/95 border-2 border-accent shadow-lg',
    hover: 'bg-background/95 border border-border hover:border-accent/50 shadow-md transition-all',
  },
  
  // Panel styles
  panel: {
    default: 'bg-background border border-border/30',
    floating: 'bg-background border border-border/30 shadow-2xl',
    sidebar: 'bg-background border-r border-border/30',
  }
} as const;

// ======================
// Theme Colors (Diagram-specific)
// ======================

export const diagramColors = {
  // Shape fills
  fill: {
    blue: '#3b82f6',
    red: '#ef4444',
    green: '#10b981',
    yellow: '#f59e0b',
    purple: '#a855f7',
    pink: '#ec4899',
    cyan: '#06b6d4',
    gray: '#6b7280',
  },
  
  // Shape strokes
  stroke: {
    blue: '#60a5fa',
    red: '#f87171',
    green: '#34d399',
    yellow: '#fbbf24',
    purple: '#c084fc',
    pink: '#f472b6',
    cyan: '#22d3ee',
    gray: '#9ca3af',
  },
  
  // Connector colors
  connector: {
    default: '#60a5fa',
    success: '#34d399',
    error: '#f87171',
    warning: '#fbbf24',
    info: '#60a5fa',
  }
} as const;
