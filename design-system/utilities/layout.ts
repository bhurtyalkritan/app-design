/**
 * Layout Utility Classes
 * Extends design-system tokens with predefined layout patterns
 * Import tokens for basic spacing, use these for combined patterns
 */

import { spacing as spacingTokens } from '../tokens/spacing';

// Re-export tokens for convenience
export { spacingTokens };

// ======================
// Flexbox Layouts
// ======================

export const flex = {
  // Basic flex containers
  row: 'flex flex-row',
  col: 'flex flex-col',
  rowReverse: 'flex flex-row-reverse',
  colReverse: 'flex flex-col-reverse',
  
  // Alignment
  center: 'flex items-center justify-center',
  centerRow: 'flex flex-row items-center justify-center',
  centerCol: 'flex flex-col items-center justify-center',
  
  // Common patterns
  between: 'flex items-center justify-between',
  betweenStart: 'flex items-start justify-between',
  betweenEnd: 'flex items-end justify-between',
  around: 'flex items-center justify-around',
  evenly: 'flex items-center justify-evenly',
  
  // Alignment variations
  start: 'flex items-start justify-start',
  end: 'flex items-end justify-end',
  itemsCenter: 'flex items-center',
  itemsStart: 'flex items-start',
  itemsEnd: 'flex items-end',
  justifyCenter: 'flex justify-center',
  justifyStart: 'flex justify-start',
  justifyEnd: 'flex justify-end',
  
  // Wrap
  wrap: 'flex flex-wrap',
  wrapReverse: 'flex flex-wrap-reverse',
  nowrap: 'flex flex-nowrap',
  
  // Responsive flex
  responsive: {
    row: 'flex flex-col sm:flex-row',
    col: 'flex flex-row sm:flex-col',
  }
} as const;

// ======================
// Grid Layouts
// ======================

export const grid = {
  // Basic grids
  base: 'grid',
  cols1: 'grid grid-cols-1',
  cols2: 'grid grid-cols-2',
  cols3: 'grid grid-cols-3',
  cols4: 'grid grid-cols-4',
  cols5: 'grid grid-cols-5',
  cols6: 'grid grid-cols-6',
  
  // Auto-fit patterns
  autoFit: 'grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))]',
  autoFill: 'grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))]',
  
  // Gap sizes
  gap: {
    none: 'grid gap-0',
    xs: 'grid gap-1',
    sm: 'grid gap-2',
    md: 'grid gap-4',
    lg: 'grid gap-6',
    xl: 'grid gap-8',
  },
  
  // Common patterns
  card: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4',
  dashboard: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4',
} as const;

// ======================
// Sizing
// ======================

export const size = {
  // Width
  full: 'w-full',
  screen: 'w-screen',
  auto: 'w-auto',
  fit: 'w-fit',
  min: 'w-min',
  max: 'w-max',
  
  // Height
  hFull: 'h-full',
  hScreen: 'h-screen',
  hAuto: 'h-auto',
  hFit: 'h-fit',
  hMin: 'h-min',
  hMax: 'h-max',
  
  // Both
  fullSize: 'w-full h-full',
  screenSize: 'w-screen h-screen',
  square: 'aspect-square',
  
  // Common dimensions
  icon: 'w-4 h-4',
  iconMd: 'w-5 h-5',
  iconLg: 'w-6 h-6',
  iconXl: 'w-8 h-8',
  button: 'h-9 px-4',
  input: 'h-9 px-3',
} as const;

// ======================
// Spacing (extends tokens)
// ======================

export const spacing = {
  // Re-export from tokens
  padding: spacingTokens.padding,
  gap: spacingTokens.gap,
  
  // Additional padding variations
  px: {
    none: 'px-0',
    xs: 'px-1',
    sm: 'px-2',
    md: 'px-4',
    lg: 'px-6',
    xl: 'px-8',
  },
  py: {
    none: 'py-0',
    xs: 'py-1',
    sm: 'py-2',
    md: 'py-4',
    lg: 'py-6',
    xl: 'py-8',
  },
  
  // Margin
  m: {
    none: 'm-0',
    xs: 'm-1',
    sm: 'm-2',
    md: 'm-4',
    lg: 'm-6',
    xl: 'm-8',
    auto: 'm-auto',
  },
  mx: {
    none: 'mx-0',
    xs: 'mx-1',
    sm: 'mx-2',
    md: 'mx-4',
    lg: 'mx-6',
    xl: 'mx-8',
    auto: 'mx-auto',
  },
  my: {
    none: 'my-0',
    xs: 'my-1',
    sm: 'my-2',
    md: 'my-4',
    lg: 'my-6',
    xl: 'my-8',
  },
} as const;

// ======================
// Position
// ======================

export const position = {
  relative: 'relative',
  absolute: 'absolute',
  fixed: 'fixed',
  sticky: 'sticky',
  
  // Absolute positioning helpers
  absoluteFull: 'absolute inset-0',
  absoluteCenter: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  absoluteTopLeft: 'absolute top-0 left-0',
  absoluteTopRight: 'absolute top-0 right-0',
  absoluteBottomLeft: 'absolute bottom-0 left-0',
  absoluteBottomRight: 'absolute bottom-0 right-0',
  
  // Fixed positioning
  fixedFull: 'fixed inset-0',
  fixedTop: 'fixed top-0 left-0 right-0',
  fixedBottom: 'fixed bottom-0 left-0 right-0',
  fixedLeft: 'fixed top-0 bottom-0 left-0',
  fixedRight: 'fixed top-0 bottom-0 right-0',
  
  // Z-index
  z: {
    base: 'z-0',
    below: 'z-[-1]',
    above: 'z-10',
    modal: 'z-50',
    tooltip: 'z-[100]',
    max: 'z-[9999]',
  }
} as const;

// ======================
// Overflow
// ======================

export const overflow = {
  auto: 'overflow-auto',
  hidden: 'overflow-hidden',
  visible: 'overflow-visible',
  scroll: 'overflow-scroll',
  
  x: {
    auto: 'overflow-x-auto',
    hidden: 'overflow-x-hidden',
    scroll: 'overflow-x-scroll',
  },
  y: {
    auto: 'overflow-y-auto',
    hidden: 'overflow-y-hidden',
    scroll: 'overflow-y-scroll',
  },
  
  // Common patterns
  scrollable: 'overflow-auto',
  scrollableY: 'overflow-y-auto overflow-x-hidden',
  scrollableX: 'overflow-x-auto overflow-y-hidden',
} as const;

// ======================
// Display
// ======================

export const display = {
  block: 'block',
  inline: 'inline',
  inlineBlock: 'inline-block',
  flex: 'flex',
  inlineFlex: 'inline-flex',
  grid: 'grid',
  inlineGrid: 'inline-grid',
  hidden: 'hidden',
  
  // Visibility
  visible: 'visible',
  invisible: 'invisible',
  
  // Responsive display
  hideOnMobile: 'hidden sm:block',
  showOnMobile: 'block sm:hidden',
  hideOnDesktop: 'block lg:hidden',
  showOnDesktop: 'hidden lg:block',
} as const;

// ======================
// Common Patterns
// ======================

export const container = {
  // Page containers
  page: 'w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  narrow: 'w-full max-w-4xl mx-auto px-4 sm:px-6',
  wide: 'w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8',
  
  // Panel/card containers
  panel: 'flex flex-col h-full',
  card: 'rounded-lg border border-border bg-background p-4',
  section: 'space-y-4',
  
  // Scrollable containers
  scrollable: 'flex-1 overflow-auto min-h-0',
  scrollableY: 'flex-1 overflow-y-auto overflow-x-hidden min-h-0',
} as const;
