# Design System Utilities - ClassName Guide

Comprehensive guide to using predefined className combinations from the design system.

## Overview

The design system provides utilities that eliminate the need to remember complex className combinations. Instead of manually composing Tailwind classes, use these semantic helpers for consistency and maintainability.

## Philosophy

- **Tokens** (`/tokens`) - Base values (colors, spacing, typography sizes)
- **Utilities** (`/utilities`) - Combined className patterns that use tokens
- **Components** (`/components`) - Full React components

## Import Pattern

```typescript
// Import utilities namespace
import { utilities } from '@/components/design-system';

// Or import specific categories
import { flex, text, border } from '@/components/design-system/utilities';

// Or use the utils alias
import { utils } from '@/components/design-system';
const { flex, text } = utils;
```

---

## Layout Utilities (`utilities/layout.ts`)

### Flexbox

```typescript
import { flex } from '@/components/design-system/utilities';

// Basic layouts
<div className={flex.row}>Horizontal</div>
<div className={flex.col}>Vertical</div>
<div className={flex.center}>Perfectly centered</div>

// Common patterns
<div className={flex.between}>Space between items</div>
<div className={flex.around}>Space around items</div>
<div className={flex.itemsCenter}>Center items vertically</div>

// Wrapping
<div className={flex.wrap}>Wraps when needed</div>
```

**Available patterns:**
- `flex.row`, `flex.col`, `flex.rowReverse`, `flex.colReverse`
- `flex.center`, `flex.centerRow`, `flex.centerCol`
- `flex.between`, `flex.betweenStart`, `flex.betweenEnd`
- `flex.around`, `flex.evenly`
- `flex.start`, `flex.end`
- `flex.wrap`, `flex.wrapReverse`, `flex.nowrap`

### Grid

```typescript
import { grid } from '@/components/design-system/utilities';

// Fixed columns
<div className={grid.cols2}>2 columns</div>
<div className={grid.cols3}>3 columns</div>

// Auto-fit responsive
<div className={grid.autoFit}>Auto-fits columns</div>

// With gap
<div className={grid.gap.md}>Grid with medium gap</div>

// Common patterns
<div className={grid.card}>Responsive card grid</div>
<div className={grid.dashboard}>Dashboard layout</div>
```

### Sizing

```typescript
import { size } from '@/components/design-system/utilities';

// Width/Height
<div className={size.full}>Full width</div>
<div className={size.fullSize}>Full width & height</div>

// Icons
<Icon className={size.icon} />      // 16px
<Icon className={size.iconLg} />    // 24px
<Icon className={size.iconXl} />    // 32px

// Components
<Button className={size.button}>Standard button height</Button>
<input className={size.input} />
```

### Spacing

```typescript
import { spacing } from '@/components/design-system/utilities';

// Padding (uses tokens)
<div className={spacing.padding.md}>Medium padding</div>
<div className={spacing.px.lg}>Large horizontal padding</div>

// Margin
<div className={spacing.m.auto}>Centered with auto margin</div>
<div className={spacing.my.md}>Medium vertical margin</div>

// Gap
<div className={cn(flex.row, spacing.gap.sm)}>Row with small gap</div>
```

### Position

```typescript
import { position } from '@/components/design-system/utilities';

// Basic positioning
<div className={position.relative}>Relative</div>
<div className={position.absolute}>Absolute</div>

// Absolute helpers
<div className={position.absoluteFull}>Covers parent</div>
<div className={position.absoluteCenter}>Perfectly centered</div>
<div className={position.absoluteTopRight}>Top right corner</div>

// Z-index
<div className={position.z.modal}>Modal layer</div>
<div className={position.z.tooltip}>Tooltip layer</div>
```

### Overflow

```typescript
import { overflow } from '@/components/design-system/utilities';

// All directions
<div className={overflow.auto}>Auto overflow</div>
<div className={overflow.hidden}>Hidden overflow</div>

// Specific axes
<div className={overflow.y.auto}>Vertical scroll</div>
<div className={overflow.x.hidden}>Hide horizontal overflow</div>

// Common patterns
<div className={overflow.scrollableY}>Vertical scrollable</div>
```

### Container Patterns

```typescript
import { container } from '@/components/design-system/utilities';

// Page containers
<div className={container.page}>Standard page width</div>
<div className={container.narrow}>Narrow content</div>
<div className={container.wide}>Wide layout</div>

// Components
<div className={container.panel}>Full-height panel</div>
<div className={container.card}>Card container</div>
<div className={container.scrollable}>Scrollable container</div>
```

---

## Typography Utilities (`utilities/typography.ts`)

### Text Styles

```typescript
import { text, heading, body, label } from '@/components/design-system/utilities';

// Sizes (from tokens)
<p className={text.sm}>Small text</p>
<p className={text.base}>Base text</p>
<p className={text.lg}>Large text</p>

// Weight (from tokens)
<span className={text.semibold}>Semi-bold</span>
<span className={text.bold}>Bold</span>

// Alignment
<p className={text.center}>Centered</p>
<p className={text.right}>Right-aligned</p>

// Truncate
<p className={text.truncate}>Single line truncate</p>
<p className={text.clamp[2]}>2 line clamp</p>

// Transform
<span className={text.uppercase}>Uppercase</span>
```

### Colors

```typescript
import { textColor } from '@/components/design-system/utilities';

// Base colors
<p className={textColor.primary}>Primary text</p>
<p className={textColor.secondary}>Secondary text</p>
<p className={textColor.muted}>Muted text</p>

// Status colors
<span className={textColor.success}>Success</span>
<span className={textColor.error}>Error</span>
<span className={textColor.warning}>Warning</span>

// Node colors
<span className={textColor.ai}>AI node color</span>
<span className={textColor.dataset}>Dataset color</span>
```

### Headings

```typescript
import { heading } from '@/components/design-system/utilities';

<h1 className={heading.h1}>Main Title</h1>
<h2 className={heading.h2}>Section Title</h2>
<h3 className={heading.h3}>Subsection</h3>

// Specialized headings
<h4 className={heading.section}>Section Heading</h4>
<h5 className={heading.card}>Card Heading</h5>
```

### Body Text

```typescript
import { body } from '@/components/design-system/utilities';

<p className={body.default}>Standard paragraph</p>
<p className={body.sm}>Small paragraph</p>
<p className={body.muted}>Muted description</p>
<p className={body.description}>Description text</p>
<span className={body.caption}>Small caption</span>

// Code
<code className={body.code}>Code block</code>
<code className={body.codeInline}>inline code</code>
```

### Labels

```typescript
import { label } from '@/components/design-system/utilities';

<label className={label.default}>Field Label</label>
<label className={label.required}>Required Field*</label>
<label className={label.optional}>Optional Field (optional)</label>

// Small labels
<span className={label.sm}>Small Label</span>
<span className={label.badge}>Badge Label</span>
```

### Links

```typescript
import { link } from '@/components/design-system/utilities';

<a className={link.default}>Standard Link</a>
<a className={link.muted}>Muted Link</a>
<a className={link.underline}>Underlined Link</a>
<button className={link.button}>Button-style Link</button>
```

### Text Patterns

```typescript
import { textPattern } from '@/components/design-system/utilities';

// Node text
<h3 className={textPattern.nodeTitle}>Node Title</h3>
<p className={textPattern.nodeSubtitle}>Node subtitle</p>

// Status
<span className={textPattern.statusSuccess}>SUCCESS</span>
<span className={textPattern.statusError}>ERROR</span>

// Metadata
<time className={textPattern.timestamp}>2025-10-16</time>
<span className={textPattern.count}>42 items</span>
```

---

## Border & Background Utilities (`utilities/borders.ts`)

### Borders

```typescript
import { border } from '@/components/design-system/utilities';

// Border width & sides
<div className={border.default}>Border all sides</div>
<div className={border.top}>Top border only</div>

// Border radius
<div className={border.radius.default}>Rounded</div>
<div className={border.radius.lg}>Large radius</div>
<div className={border.radius.full}>Circular</div>

// Border colors
<div className={border.color.default}>Default border</div>
<div className={border.color.success}>Green border</div>

// Common patterns
<div className={border.card}>Card border</div>
<div className={border.node}>Node border</div>
<input className={border.input} />
```

### Backgrounds

```typescript
import { background } from '@/components/design-system/utilities';

// Solid backgrounds
<div className={background.default}>Default background</div>
<div className={background.card}>Card background</div>

// Opacity variations
<div className={background.subtle}>Subtle background</div>
<div className={background.transparent}>Transparent</div>

// Status backgrounds
<div className={background.success}>Success background</div>
<div className={background.warning}>Warning background</div>

// Gradients
<div className={background.gradient.blue}>Blue gradient</div>
<div className={background.gradient.purple}>Purple gradient</div>

// Backdrop blur
<div className={background.blur.md}>Blurred backdrop</div>
```

### Shadows

```typescript
import { shadow } from '@/components/design-system/utilities';

// Shadow sizes
<div className={shadow.sm}>Small shadow</div>
<div className={shadow.lg}>Large shadow</div>
<div className={shadow['2xl']}>Extra large shadow</div>

// Colored shadows
<div className={shadow.color.blue}>Blue glow</div>
<div className={shadow.color.purple}>Purple glow</div>

// Common patterns
<div className={shadow.card}>Card shadow</div>
<div className={shadow.modal}>Modal shadow</div>
```

### Rings (Focus States)

```typescript
import { ring } from '@/components/design-system/utilities';

// Ring width & colors
<div className={ring.default}>Standard ring</div>
<div className={ring.color.primary}>Primary ring</div>

// Focus patterns
<input className={ring.focus} />
<button className={ring.focusPrimary}>Primary focus ring</button>
<div className={ring.selected}>Selected state</div>
```

### Opacity

```typescript
import { opacity } from '@/components/design-system/utilities';

<div className={opacity[50]}>50% opacity</div>
<div className={opacity.disabled}>Disabled state</div>
<div className={opacity.muted}>Muted state</div>
```

### Surface Patterns

```typescript
import { surface, pattern } from '@/components/design-system/utilities';

// Cards & panels
<div className={surface.card}>Card surface</div>
<div className={surface.panel}>Panel surface</div>

// Interactive
<button className={surface.interactive}>Hover effect</button>

// Glass morphism
<div className={pattern.glass}>Glass effect</div>
<div className={pattern.glassStrong}>Strong glass</div>

// Overlays
<div className={pattern.overlay}>Dark overlay</div>
<div className={pattern.overlayStrong}>Strong overlay</div>
```

---

## Complete Examples

### Node Header

```typescript
import { flex, spacing, text, textColor, border } from '@/components/design-system/utilities';

<div className={cn(
  flex.between,
  spacing.px.md,
  spacing.py.sm,
  border.bottom,
  border.color.muted
)}>
  <div className={cn(flex.row, spacing.gap.xs)}>
    <Icon className={textColor.ai} />
    <span className={text.semibold}>AI Agent</span>
  </div>
  <button className={link.button}>
    <Settings className={size.icon} />
  </button>
</div>
```

### Card Component

```typescript
import { surface, spacing, flex } from '@/components/design-system/utilities';

<div className={cn(
  surface.card,
  spacing.padding.md,
  flex.col,
  spacing.gap.md
)}>
  <h3 className={heading.card}>Card Title</h3>
  <p className={body.muted}>Card description</p>
</div>
```

### Scrollable Panel

```typescript
import { container, flex, spacing } from '@/components/design-system/utilities';

<div className={container.panel}>
  <header className={cn(spacing.padding.md, border.bottom)}>
    <h2 className={heading.panel}>Panel Title</h2>
  </header>
  <div className={cn(container.scrollableY, spacing.padding.md)}>
    {/* Scrollable content */}
  </div>
</div>
```

### Form Input

```typescript
import { flex, spacing, label as labelStyles, border, ring } from '@/components/design-system/utilities';

<div className={cn(flex.col, spacing.gap.xs)}>
  <label className={labelStyles.required}>Email</label>
  <input 
    className={cn(
      border.input,
      spacing.px.md,
      size.input,
      ring.focus
    )}
  />
</div>
```

---

## Best Practices

### 1. Use Semantic Names

```typescript
// ✅ Good - Semantic and clear
<div className={flex.between}>

// ❌ Bad - Raw Tailwind
<div className="flex items-center justify-between">
```

### 2. Combine with `cn()` for Conditional Classes

```typescript
import { cn } from '@/lib/utils';

<div className={cn(
  flex.row,
  spacing.gap.md,
  isActive && border.color.primary
)}>
```

### 3. Prefer Utilities Over Components for Simple Patterns

```typescript
// ✅ Good for simple layouts
<div className={flex.between}>

// ❌ Overkill - don't create a component for this
<FlexBetween>
```

### 4. Use TypeScript Autocomplete

The utilities are fully typed, so your IDE will provide autocomplete:

```typescript
flex.    // IDE shows: row, col, center, between, etc.
text.    // IDE shows: xs, sm, bold, truncate, etc.
```

### 5. Namespace Imports for Clarity

```typescript
// ✅ Clear which category
import { utils } from '@/components/design-system';
<div className={utils.flex.center}>

// Or
import * as Layout from '@/components/design-system/utilities/layout';
<div className={Layout.flex.center}>
```

---

## Migration Guide

### Before (Raw Tailwind)

```typescript
<div className="flex items-center justify-between px-4 py-2 border-b border-border/20">
  <span className="text-sm font-semibold text-text">Title</span>
  <button className="text-xs text-text-secondary hover:text-text">Action</button>
</div>
```

### After (Design System Utilities)

```typescript
import { flex, spacing, border, text, textColor, link } from '@/components/design-system/utilities';

<div className={cn(
  flex.between,
  spacing.px.md,
  spacing.py.sm,
  border.bottom,
  border.color.muted
)}>
  <span className={cn(text.sm, text.semibold, textColor.primary)}>Title</span>
  <button className={cn(text.xs, link.muted)}>Action</button>
</div>
```

---

## Summary

### Key Benefits

- ✅ **Consistency** - Same patterns used everywhere
- ✅ **Maintainability** - Change once, update everywhere
- ✅ **Discoverability** - TypeScript autocomplete guides you
- ✅ **Readability** - Semantic names are clearer than raw Tailwind
- ✅ **Type Safety** - Catch errors at compile time
- ✅ **No Duplication** - Extends tokens, doesn't duplicate them

### When to Use What

- **Tokens** (`typography`, `spacing`, `colors`) - For basic values
- **Utilities** (`flex`, `text`, `border`) - For className combinations
- **Components** (`Button`, `Input`, `Card`) - For full React components

### File Structure

```
design-system/
├── tokens/           # Base values (sizes, colors, spacing)
├── utilities/        # className combinations (NEW!)
│   ├── layout.ts
│   ├── typography.ts
│   ├── borders.ts
│   └── index.ts
├── primitives/       # Base React components
└── components/       # Complex React components
```
