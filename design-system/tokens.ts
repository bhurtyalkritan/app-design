// Design System Tokens
// Core values that define the visual language

export const tokens = {
  // Spacing scale (rem-based for accessibility)
  spacing: {
    xs: '0.25rem',   // 4px
    sm: '0.5rem',    // 8px
    md: '0.75rem',   // 12px
    lg: '1rem',      // 16px
    xl: '1.5rem',    // 24px
    '2xl': '2rem',   // 32px
    '3xl': '3rem',   // 48px
    '4xl': '4rem',   // 64px
  },

  // Font sizes
  fontSize: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem',// 30px
    '4xl': '2.25rem', // 36px
  },

  // Font weights
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  // Line heights
  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75',
  },

  // Border radius
  radius: {
    none: '0',
    sm: '0.25rem',   // 4px
    base: '0.5rem',  // 8px
    md: '0.75rem',   // 12px
    lg: '1rem',      // 16px
    full: '9999px',
  },

  // Shadows
  shadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  },

  // Z-index layers
  zIndex: {
    base: '0',
    dropdown: '1000',
    sticky: '1100',
    overlay: '1200',
    modal: '1300',
    popover: '1400',
    tooltip: '1500',
    notification: '1600',
  },

  // Transitions
  transition: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  },

  // Breakpoints (for reference, actual responsive handled by Tailwind)
  breakpoint: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
} as const;

// Color semantic tokens (mapped to Tailwind CSS variables)
export const semanticColors = {
  // Primary actions and focus states
  primary: {
    default: 'var(--color-accent)',
    hover: 'var(--color-accent-hover)',
    active: 'var(--color-accent-active)',
    disabled: 'var(--color-accent-disabled)',
  },

  // Destructive actions
  danger: {
    default: 'var(--color-danger)',
    hover: 'var(--color-danger-hover)',
    active: 'var(--color-danger-active)',
    light: 'var(--color-danger-light)',
  },

  // Success states
  success: {
    default: 'var(--color-success)',
    hover: 'var(--color-success-hover)',
    light: 'var(--color-success-light)',
  },

  // Warning states
  warning: {
    default: 'var(--color-warning)',
    hover: 'var(--color-warning-hover)',
    light: 'var(--color-warning-light)',
  },

  // Info states
  info: {
    default: 'var(--color-info)',
    hover: 'var(--color-info-hover)',
    light: 'var(--color-info-light)',
  },

  // Neutral/background colors
  background: {
    primary: 'var(--color-background)',
    secondary: 'var(--color-card)',
    tertiary: 'var(--color-background-tertiary)',
  },

  // Border colors
  border: {
    default: 'var(--color-border)',
    light: 'var(--color-border-light)',
    dark: 'var(--color-border-dark)',
  },

  // Text colors
  text: {
    primary: 'var(--color-text)',
    secondary: 'var(--color-text-subtle)',
    disabled: 'var(--color-text-disabled)',
    inverse: 'var(--color-text-inverse)',
  },
} as const;

// Type exports for TypeScript
export type SpacingToken = keyof typeof tokens.spacing;
export type FontSizeToken = keyof typeof tokens.fontSize;
export type FontWeightToken = keyof typeof tokens.fontWeight;
export type RadiusToken = keyof typeof tokens.radius;
export type ShadowToken = keyof typeof tokens.shadow;
export type TransitionToken = keyof typeof tokens.transition;

// Helper to get token values
export const getToken = {
  spacing: (key: SpacingToken) => tokens.spacing[key],
  fontSize: (key: FontSizeToken) => tokens.fontSize[key],
  fontWeight: (key: FontWeightToken) => tokens.fontWeight[key],
  radius: (key: RadiusToken) => tokens.radius[key],
  shadow: (key: ShadowToken) => tokens.shadow[key],
  transition: (key: TransitionToken) => tokens.transition[key],
};
