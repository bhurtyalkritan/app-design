/**
 * Design System Typography Tokens
 * Font sizes, weights, and text styles
 */

export const typography = {
  // Font sizes
  size: {
    xs: 'text-xs', // 12px
    sm: 'text-sm', // 14px
    base: 'text-base', // 16px
    lg: 'text-lg', // 18px
    xl: 'text-xl', // 20px
    '2xl': 'text-2xl', // 24px
  },

  // Font weights
  weight: {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  },

  // Common text styles
  style: {
    label: 'text-xs font-medium text-text-subtle',
    title: 'text-base font-semibold text-text',
    subtitle: 'text-xs text-text-subtle',
    body: 'text-sm text-text',
    code: 'font-mono text-xs',
  },
} as const;
