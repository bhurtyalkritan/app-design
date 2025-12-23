/**
 * Border & Background Utility Classes
 * Extends design-system tokens with border, background, and shadow patterns
 */

import { colors } from '../tokens/colors';

// Re-export color tokens
export { colors };

// ======================
// Border Utilities
// ======================

export const border = {
  // Border width
  none: 'border-0',
  default: 'border',
  thick: 'border-2',
  
  // Border sides
  top: 'border-t',
  right: 'border-r',
  bottom: 'border-b',
  left: 'border-l',
  x: 'border-x',
  y: 'border-y',
  
  // Border radius
  radius: {
    none: 'rounded-none',
    sm: 'rounded-sm',
    default: 'rounded',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
  },
  
  // Border colors (common patterns)
  color: {
    default: 'border-border',
    muted: 'border-border/30',
    subtle: 'border-border/20',
    strong: 'border-border/60',
    primary: 'border-primary',
    success: 'border-green-400',
    warning: 'border-yellow-400',
    error: 'border-red-400',
    info: 'border-blue-400',
  },
  
  // Common border patterns
  card: 'border border-border/30 rounded-lg',
  panel: 'border border-border/20 rounded-md',
  input: 'border border-border/40 rounded-md',
  button: 'border border-border/30 rounded-md',
  node: 'border border-border/40 rounded-xl',
} as const;

// ======================
// Background Utilities
// ======================

export const background = {
  // Solid backgrounds
  default: 'bg-background',
  card: 'bg-card',
  muted: 'bg-muted',
  accent: 'bg-accent',
  
  // Opacity variations
  subtle: 'bg-background/60',
  semiTransparent: 'bg-background/80',
  transparent: 'bg-transparent',
  
  // Status backgrounds
  success: 'bg-green-500/10',
  warning: 'bg-yellow-500/10',
  error: 'bg-red-500/10',
  info: 'bg-blue-500/10',
  
  // Gradients (common patterns)
  gradient: {
    blue: 'bg-gradient-to-br from-blue-500/20 via-cyan-500/20 to-blue-500/20',
    purple: 'bg-gradient-to-br from-purple-500/20 via-indigo-500/20 to-purple-500/20',
    green: 'bg-gradient-to-br from-green-500/20 via-emerald-500/20 to-green-500/20',
    cyan: 'bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-indigo-500/20',
    violet: 'bg-gradient-to-br from-violet-500/20 via-purple-500/20 to-fuchsia-500/20',
    gray: 'bg-gradient-to-br from-gray-800/90 to-gray-900/90',
  },
  
  // Backdrop blur
  blur: {
    none: 'backdrop-blur-none',
    sm: 'backdrop-blur-sm',
    default: 'backdrop-blur',
    md: 'backdrop-blur-md',
    lg: 'backdrop-blur-lg',
    xl: 'backdrop-blur-xl',
  },
} as const;

// ======================
// Shadow Utilities
// ======================

export const shadow = {
  // Shadow sizes
  none: 'shadow-none',
  sm: 'shadow-sm',
  default: 'shadow',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  '2xl': 'shadow-2xl',
  inner: 'shadow-inner',
  
  // Colored shadows
  color: {
    blue: 'shadow-blue-500/30',
    purple: 'shadow-purple-500/30',
    green: 'shadow-green-500/30',
    cyan: 'shadow-cyan-500/30',
    violet: 'shadow-violet-500/30',
    red: 'shadow-red-500/30',
  },
  
  // Common patterns
  card: 'shadow-lg shadow-black/10',
  panel: 'shadow-2xl shadow-black/20',
  node: 'shadow-lg',
  nodeSelected: 'shadow-2xl',
  dropdown: 'shadow-xl shadow-black/30',
  modal: 'shadow-2xl shadow-black/50',
} as const;

// ======================
// Ring Utilities (for focus states)
// ======================

export const ring = {
  // Ring width
  none: 'ring-0',
  default: 'ring-2',
  thick: 'ring-4',
  
  // Ring colors
  color: {
    default: 'ring-ring',
    primary: 'ring-primary',
    success: 'ring-green-400',
    warning: 'ring-yellow-400',
    error: 'ring-red-400',
    info: 'ring-blue-400',
  },
  
  // Ring offset
  offset: {
    none: 'ring-offset-0',
    sm: 'ring-offset-1',
    default: 'ring-offset-2',
    lg: 'ring-offset-4',
  },
  
  // Common patterns
  focus: 'ring-2 ring-ring ring-offset-2 ring-offset-background',
  focusPrimary: 'ring-2 ring-primary ring-offset-2 ring-offset-background',
  selected: 'ring-2 ring-primary/50 ring-offset-1',
} as const;

// ======================
// Opacity Utilities
// ======================

export const opacity = {
  0: 'opacity-0',
  10: 'opacity-10',
  20: 'opacity-20',
  30: 'opacity-30',
  40: 'opacity-40',
  50: 'opacity-50',
  60: 'opacity-60',
  70: 'opacity-70',
  80: 'opacity-80',
  90: 'opacity-90',
  100: 'opacity-100',
  
  // Common patterns
  disabled: 'opacity-40',
  muted: 'opacity-60',
  subtle: 'opacity-80',
} as const;

// ======================
// Common Surface Patterns
// ======================

export const surface = {
  // Cards
  card: 'bg-card border border-border/30 rounded-lg shadow-lg',
  cardHover: 'bg-card border border-border/30 rounded-lg shadow-lg hover:border-border/50 transition-colors',
  
  // Panels
  panel: 'bg-background/95 backdrop-blur-sm border border-border/20 rounded-md shadow-2xl',
  panelFloating: 'bg-background/95 backdrop-blur-md border border-border/30 rounded-lg shadow-2xl',
  
  // Input-like surfaces
  input: 'bg-background/60 border border-border/40 rounded-md',
  inputFocus: 'bg-background/60 border border-border/40 rounded-md focus:border-border/60 focus:ring-2 focus:ring-ring',
  
  // Nodes
  node: 'bg-gradient-to-br border rounded-xl shadow-lg backdrop-blur-sm',
  nodeSelected: 'ring-2 ring-offset-1 shadow-2xl',
  
  // Interactive surfaces
  interactive: 'hover:bg-accent/50 transition-colors cursor-pointer',
  interactiveSubtle: 'hover:bg-background/60 transition-colors cursor-pointer',
} as const;

// ======================
// Combined Patterns
// ======================

export const pattern = {
  // Glass morphism
  glass: 'bg-background/80 backdrop-blur-md border border-border/30',
  glassStrong: 'bg-background/95 backdrop-blur-xl border border-border/40',
  
  // Frosted glass
  frosted: 'bg-background/60 backdrop-blur-sm border border-border/20',
  
  // Solid surface
  solid: 'bg-background border border-border',
  solidCard: 'bg-card border border-border/30',
  
  // Dark overlay
  overlay: 'bg-black/50 backdrop-blur-sm',
  overlayStrong: 'bg-black/80 backdrop-blur-md',
  
  // Dividers
  divider: 'border-t border-border/20',
  dividerStrong: 'border-t border-border/40',
} as const;
