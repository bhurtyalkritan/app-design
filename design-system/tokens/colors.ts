/**
 * Design System Color Tokens
 * Centralized color palette for consistent theming
 */

export const colors = {
  // Node color schemes - matching original DefaultNode exactly
  nodeSchemes: {
    blue: {
      base: 'from-blue-500/20 via-cyan-500/20 to-blue-500/20',
      border: 'border-blue-500',
      borderHover: 'hover:border-blue-500/60',
      selected: 'border-blue-400 ring-2 ring-blue-400/50 shadow-blue-500/30',
      port: 'bg-blue-500',
      portHover: 'hover:ring-blue-400',
    },
    purple: {
      base: 'from-purple-900/90 via-indigo-900/90 to-purple-900/90',
      border: 'border-purple-500',
      borderHover: 'hover:border-purple-500',
      selected: 'border-purple-400 ring-2 ring-purple-400/50 shadow-purple-500/50',
      port: 'bg-purple-500',
      portHover: 'hover:ring-purple-400',
    },
    cyan: {
      base: 'from-cyan-500/20 via-blue-500/20 to-indigo-500/20',
      border: 'border-cyan-500',
      borderHover: 'hover:border-cyan-500/60',
      selected: 'border-cyan-400 ring-2 ring-cyan-400/50 shadow-cyan-500/30',
      port: 'bg-cyan-400',
      portHover: 'hover:ring-cyan-400',
    },
    green: {
      base: 'from-green-500/20 via-emerald-500/20 to-green-500/20',
      border: 'border-green-500',
      borderHover: 'hover:border-green-500/60',
      selected: 'border-green-400 ring-2 ring-green-400/50 shadow-green-500/30',
      port: 'bg-green-500',
      portHover: 'hover:ring-green-400',
    },
    violet: {
      base: 'from-violet-500/20 via-purple-500/20 to-fuchsia-500/20',
      border: 'border-violet-500',
      borderHover: 'hover:border-violet-500/60',
      selected: 'border-violet-400 ring-2 ring-violet-400/50 shadow-violet-500/30',
      port: 'bg-violet-400',
      portHover: 'hover:ring-violet-400',
    },
    gray: {
      base: 'from-gray-800/90 to-gray-900/90',
      border: 'border-gray-600',
      borderHover: 'hover:border-gray-500',
      selected: 'border-gray-400 ring-2 ring-gray-400/50',
      port: 'bg-gray-500',
      portHover: 'hover:ring-gray-400',
    },
    indigo: {
      base: 'from-indigo-500/20 via-purple-500/20 to-pink-500/20',
      border: 'border-indigo-500',
      borderHover: 'hover:border-indigo-500/60',
      selected: 'border-indigo-400 ring-2 ring-indigo-400/50 shadow-indigo-500/30',
      port: 'bg-indigo-400',
      portHover: 'hover:ring-indigo-400',
    },
    yellow: {
      base: 'from-yellow-500/20 via-amber-500/20 to-yellow-500/20',
      border: 'border-yellow-500',
      borderHover: 'hover:border-yellow-500/60',
      selected: 'border-yellow-400 ring-2 ring-yellow-400/50 shadow-yellow-500/30',
      port: 'bg-yellow-400',
      portHover: 'hover:ring-yellow-400',
    },
    red: {
      base: 'from-red-500/20 via-rose-500/20 to-red-500/20',
      border: 'border-red-500',
      borderHover: 'hover:border-red-500/60',
      selected: 'border-red-400 ring-2 ring-red-400/50 shadow-red-500/30',
      port: 'bg-red-400',
      portHover: 'hover:ring-red-400',
    },
    orange: {
      base: 'from-orange-500/20 via-amber-500/20 to-orange-500/20',
      border: 'border-orange-500',
      borderHover: 'hover:border-orange-500/60',
      selected: 'border-orange-400 ring-2 ring-orange-400/50 shadow-orange-500/30',
      port: 'bg-orange-400',
      portHover: 'hover:ring-orange-400',
    },
    pink: {
      base: 'from-pink-500/20 via-rose-500/20 to-pink-500/20',
      border: 'border-pink-500',
      borderHover: 'hover:border-pink-500/60',
      selected: 'border-pink-400 ring-2 ring-pink-400/50 shadow-pink-500/30',
      port: 'bg-pink-400',
      portHover: 'hover:ring-pink-400',
    },
    emerald: {
      base: 'from-emerald-500/20 via-green-500/20 to-emerald-500/20',
      border: 'border-emerald-500',
      borderHover: 'hover:border-emerald-500/60',
      selected: 'border-emerald-400 ring-2 ring-emerald-400/50 shadow-emerald-500/30',
      port: 'bg-emerald-400',
      portHover: 'hover:ring-emerald-400',
    },
    sky: {
      base: 'from-sky-500/20 via-blue-500/20 to-sky-500/20',
      border: 'border-sky-500',
      borderHover: 'hover:border-sky-500/60',
      selected: 'border-sky-400 ring-2 ring-sky-400/50 shadow-sky-500/30',
      port: 'bg-sky-400',
      portHover: 'hover:ring-sky-400',
    },
  },

  // Status colors
  status: {
    idle: 'text-gray-400',
    running: 'text-blue-400 animate-pulse',
    completed: 'text-green-400',
    error: 'text-red-400',
    warning: 'text-yellow-400',
  },

  // Chart/visualization palettes
  chartPalettes: {
    aurora: ['#3b82f6', '#8b5cf6', '#ec4899', '#f97316'],
    ocean: ['#0ea5e9', '#06b6d4', '#14b8a6', '#10b981'],
    sunset: ['#f59e0b', '#f97316', '#ef4444', '#dc2626'],
    forest: ['#22c55e', '#16a34a', '#84cc16', '#65a30d'],
    midnight: ['#6366f1', '#8b5cf6', '#a855f7', '#c026d3'],
    monochrome: ['#6b7280', '#9ca3af', '#d1d5db', '#e5e7eb'],
  },

  // Circuit/diagram specific colors
  circuit: {
    gate: {
      fill: 'transparent',
      stroke: '#64748b',
      strokeSelected: '#06b6d4',
      strokeWidth: 2,
      strokeWidthSelected: 2.5,
    },
    port: {
      bg: 'bg-white',
      border: 'border-gray-700',
      borderHover: 'hover:border-blue-400',
      bgHover: 'hover:bg-blue-50',
    },
    wire: {
      default: '#374151',
      active: '#3b82f6',
      selected: '#06b6d4',
    },
    signal: {
      high: '#10b981',
      low: '#64748b',
      error: '#ef4444',
    },
  },

  // Diagram canvas colors
  diagram: {
    backgrounds: {
      default: '#111827',
      dark: '#0f172a',
      darker: '#020617',
    },
    borders: {
      default: '#475569',
      light: '#64748b',
      accent: '#06b6d4',
    },
    textures: {
      grid: 'rgba(148, 163, 184, 0.12)',
      dotted: 'rgba(148, 163, 184, 0.22)',
      lined: 'rgba(148, 163, 184, 0.14)',
    },
  },
} as const;

export type ColorScheme = keyof typeof colors.nodeSchemes;
export type ChartPalette = keyof typeof colors.chartPalettes;
