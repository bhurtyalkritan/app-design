/**
 * Arkham Design System
 * Centralized component library for consistent UI
 * 
 * @version 1.0.0
 * @description A comprehensive, token-based design system built for extraction as a standalone package
 */

// Design Tokens - Core visual values
export { tokens, semanticColors, getToken } from './tokens';
export type {
  SpacingToken,
  FontSizeToken,
  FontWeightToken,
  RadiusToken,
  ShadowToken,
  TransitionToken,
} from './tokens';

// Forms - Input components
export * from './forms';

// Buttons - Action components (explicit to avoid duplicate IconButton exports)
export {
  ActionButton,
  IconButton as ActionIconButton,
  ButtonGroup,
} from './buttons/ActionButton';
export type {
  ActionButtonProps,
  IconButtonProps as ActionIconButtonProps,
  ButtonGroupProps,
} from './buttons/ActionButton';
export { LinkButton } from './buttons/LinkButton';
export type { LinkButtonProps } from './buttons/LinkButton';
export { FloatingActionButton } from './buttons/FloatingActionButton';
export type { FloatingActionButtonProps } from './buttons/FloatingActionButton';
export { ToggleButton, ToggleButtonGroup } from './buttons/ToggleButton';
export type { ToggleButtonProps, ToggleButtonGroupProps } from './buttons/ToggleButton';

// Badges - Status and label components
export * from './badges';

// Cards - Container components
export * from './cards';

// Overlays - Modal and floating components
export * from './overlay';

// Layout - Spacing and structure primitives
export * from './layout';

// Typography - Text components
export * from './typography';

// Feedback - Alerts, progress, loading states
export * from './feedback';

// Navigation - Breadcrumbs, pagination
export * from './navigation';

// Primitives - Legacy components still in use (selective exports to avoid clashes)
export { Button, type ButtonProps } from './primitives/Button';
export { Badge, type BadgeProps } from './primitives/Badge';
export { Input, type InputProps } from './primitives/Input';
export { IconButton, type IconButtonProps } from './primitives/IconButton';
export {
  Card as PrimitiveCard,
  CardHeader as PrimitiveCardHeader,
  CardBody as PrimitiveCardBody,
  CardFooter as PrimitiveCardFooter,
  type CardProps as PrimitiveCardProps,
} from './primitives/Card';

// Components - Legacy components still in use
export * from './components';

// Nodes - Legacy node components still in use
export * from './nodes';

// Utilities - Helper components
export * from './utilities';

// Design System Configuration
export const DESIGN_SYSTEM_VERSION = '1.0.0';

export const designSystemConfig = {
  name: 'Arkham Design System',
  version: DESIGN_SYSTEM_VERSION,
  prefix: 'arkham',
  theme: {
    defaultMode: 'dark' as 'light' | 'dark',
    modes: ['light', 'dark'] as const,
  },
} as const;
