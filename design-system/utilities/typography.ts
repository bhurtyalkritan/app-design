/**
 * Typography Utility Classes
 * Extends design-system tokens with additional text utilities
 * Import tokens for basic size/weight, use these for combined patterns
 */

import { typography } from '../tokens/typography';

// Re-export base tokens for convenience
export { typography };

// ======================
// Extended Text Utilities
// ======================

export const text = {
  // Re-export from tokens
  ...typography.size,
  ...typography.weight,
  
  // Alignment
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
  justify: 'text-justify',
  
  // Transform
  uppercase: 'uppercase',
  lowercase: 'lowercase',
  capitalize: 'capitalize',
  
  // Truncate
  truncate: 'truncate',
  ellipsis: 'overflow-hidden text-ellipsis whitespace-nowrap',
  clamp: {
    1: 'line-clamp-1',
    2: 'line-clamp-2',
    3: 'line-clamp-3',
    4: 'line-clamp-4',
  },
  
  // Whitespace
  nowrap: 'whitespace-nowrap',
  wrap: 'whitespace-normal',
  pre: 'whitespace-pre',
  prewrap: 'whitespace-pre-wrap',
} as const;

// ======================
// Color Utilities
// ======================

export const textColor = {
  // Base colors
  primary: 'text-text',
  secondary: 'text-text-secondary',
  muted: 'text-muted-foreground',
  
  // Status colors
  success: 'text-green-400',
  warning: 'text-yellow-400',
  error: 'text-red-400',
  info: 'text-blue-400',
  
  // Node type colors
  dataset: 'text-blue-400',
  filter: 'text-yellow-400',
  join: 'text-green-400',
  api: 'text-red-400',
  code: 'text-cyan-400',
  ml: 'text-pink-400',
  ai: 'text-violet-400',
  
  // Semantic
  disabled: 'text-text/40',
  placeholder: 'text-text/50',
  link: 'text-blue-400 hover:text-blue-300',
} as const;

// ======================
// Heading Styles
// ======================

export const heading = {
  h1: 'text-4xl font-bold tracking-tight',
  h2: 'text-3xl font-bold tracking-tight',
  h3: 'text-2xl font-semibold tracking-tight',
  h4: 'text-xl font-semibold',
  h5: 'text-lg font-semibold',
  h6: 'text-base font-semibold',
  
  // Section headings
  section: 'text-sm font-semibold uppercase tracking-wide text-text',
  subsection: 'text-xs font-semibold uppercase tracking-wide text-text-secondary',
  
  // Card/panel headings
  card: 'text-lg font-semibold text-text',
  panel: 'text-sm font-semibold text-text',
} as const;

// ======================
// Body Text Styles
// ======================

export const body = {
  // Paragraph styles
  default: 'text-base text-text leading-relaxed',
  sm: 'text-sm text-text leading-relaxed',
  lg: 'text-lg text-text leading-relaxed',
  
  // Muted text
  muted: 'text-sm text-muted-foreground',
  mutedXs: 'text-xs text-muted-foreground',
  
  // Description text
  description: 'text-sm text-text-secondary leading-snug',
  caption: 'text-xs text-text-secondary',
  
  // Code/monospace
  code: 'font-mono text-sm',
  codeInline: 'font-mono text-sm bg-background/60 px-1.5 py-0.5 rounded',
} as const;

// ======================
// Label Styles
// ======================

export const label = {
  // Form labels
  default: 'text-sm font-medium text-text',
  required: 'text-sm font-medium text-text after:content-["*"] after:ml-0.5 after:text-red-400',
  optional: 'text-sm font-medium text-text after:content-["(optional)"] after:ml-1 after:text-text-secondary after:font-normal',
  
  // Small labels
  sm: 'text-xs font-medium text-text',
  xs: 'text-[10px] font-medium text-text uppercase tracking-wide',
  
  // Badge-style labels
  badge: 'text-xs font-medium px-2 py-0.5 rounded-full',
  tag: 'text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded',
} as const;

// ======================
// Link Styles
// ======================

export const link = {
  default: 'text-blue-400 hover:text-blue-300 hover:underline transition-colors',
  muted: 'text-text-secondary hover:text-text hover:underline transition-colors',
  subtle: 'text-text hover:text-text-secondary transition-colors',
  underline: 'underline text-blue-400 hover:text-blue-300 transition-colors',
  button: 'text-text hover:text-text-secondary transition-colors cursor-pointer',
} as const;

// ======================
// Common Text Patterns
// ======================

export const textPattern = {
  // Node titles
  nodeTitle: 'text-sm font-semibold text-text truncate',
  nodeSubtitle: 'text-xs text-text-secondary truncate',
  
  // Status text
  status: 'text-xs font-medium uppercase tracking-wide',
  statusSuccess: 'text-xs font-medium uppercase tracking-wide text-green-400',
  statusWarning: 'text-xs font-medium uppercase tracking-wide text-yellow-400',
  statusError: 'text-xs font-medium uppercase tracking-wide text-red-400',
  
  // Metadata
  metadata: 'text-xs text-text-secondary',
  timestamp: 'text-xs text-text-secondary font-mono',
  count: 'text-xs font-semibold text-text-secondary',
  
  // Interactive
  interactive: 'cursor-pointer hover:text-text-secondary transition-colors',
  disabled: 'cursor-not-allowed opacity-40',
} as const;
