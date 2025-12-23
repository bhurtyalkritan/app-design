# Arkham Design System

A comprehensive, token-based design system built for extraction as a standalone package.

## 🎨 Philosophy

The Arkham Design System provides **controlled customization** - components have specific parameters that allow flexibility within boundaries that maintain UI consistency. This prevents one-off styling that fragments the visual language.

## 📦 Structure

```
design-system/
├── index.ts              # Main entry point
├── tokens.ts             # Design tokens (spacing, colors, typography)
├── forms/                # Form components
│   ├── PropertyInput.tsx
│   ├── PropertySelect.tsx
│   ├── PropertyToggle.tsx
│   ├── PropertySection.tsx
│   ├── PropertyTextarea.tsx
│   ├── PropertyColorPicker.tsx
│   └── index.ts
├── buttons/              # Button components
│   ├── ActionButton.tsx
│   ├── IconButton.tsx
│   └── index.ts
├── badges/               # Badge components
│   ├── StatusBadge.tsx
│   └── index.ts
├── overlay/              # Overlay components
│   ├── Dialog.tsx
│   ├── Toast.tsx
│   ├── Dropdown.tsx
│   ├── Tabs.tsx
│   ├── Tooltip.tsx
│   └── index.ts
├── primitives/           # Base components
└── components/           # Composite components
```

## 🎯 Design Tokens

All components use design tokens for consistency:

```typescript
import { tokens } from '@/components/design-system';

// Spacing: xs, sm, md, lg, xl, 2xl, 3xl, 4xl
tokens.spacing.md // '0.75rem'

// Font sizes: xs, sm, base, lg, xl, 2xl, 3xl, 4xl
tokens.fontSize.sm // '0.875rem'

// Radius: none, sm, base, md, lg, full
tokens.radius.base // '0.5rem'

// Shadows: sm, base, md, lg, xl
tokens.shadow.lg

// Z-index layers: base, dropdown, sticky, overlay, modal, popover, tooltip, notification
tokens.zIndex.modal // '1300'
```

## 🧩 Component Categories

### Forms
Controlled form components with consistent styling:
- `PropertyInput` - Text/number inputs
- `PropertySelect` - Dropdowns
- `PropertyToggle` - Boolean toggles
- `PropertySection` - Collapsible sections
- `PropertyTextarea` - Text areas with code support
- `PropertyColorPicker` - Color selection

### Buttons
Action-oriented button components:
- `ActionButton` - Primary/secondary/danger/ghost variants
- `IconButton` - Icon-only buttons
- `ButtonGroup` - Button grouping

### Badges
Status and label indicators:
- `StatusBadge` - Success/error/warning/info/pending
- `TagBadge` - Removable tags
- `CountBadge` - Numeric counters
- `LabelBadge` - Custom color labels

### Overlays
Modal and floating components:
- `Dialog` - Modal dialogs
- `Toast` - Notifications
- `Dropdown` - Context menus
- `Tabs` - Tab navigation
- `Tooltip` - Hover hints

## 🎨 Controlled Customization

### ✅ Allowed Customization

Components allow these controlled parameters:

```typescript
// Size variants (predefined)
<ActionButton size="sm" | "md" | "lg" />

// Color variants (predefined)
<ActionButton variant="primary" | "secondary" | "danger" | "ghost" />

// Spacing from tokens
<Dialog size="sm" | "md" | "lg" | "xl" | "full" />

// Additional className (for layout only)
<PropertyInput className="w-full" />
```

### ❌ Discouraged Customization

These should NOT be done:
- Inline styles (e.g., `style={{ color: 'red' }}`)
- Arbitrary colors (e.g., `className="bg-purple-500"`)
- Custom spacing (e.g., `className="p-7"`)
- One-off font sizes (e.g., `className="text-[13px]"`)

## 📖 Usage Examples

### Forms

```typescript
import { PropertyInput, PropertySelect } from '@/components/design-system';

<PropertyInput
  label="Name"
  value={name}
  onChange={(value) => setName(value)}
  placeholder="Enter name..."
  helperText="Your full name"
  required
/>

<PropertySelect
  label="Type"
  value={type}
  onChange={(value) => setType(value)}
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
  ]}
/>
```

### Buttons

```typescript
import { ActionButton, IconButton, ButtonGroup } from '@/components/design-system';
import { Play, Save, Trash2 } from 'lucide-react';

<ButtonGroup>
  <ActionButton icon={Play} variant="primary" onClick={handleRun}>
    Run Pipeline
  </ActionButton>
  <ActionButton icon={Save} variant="secondary">
    Save
  </ActionButton>
  <IconButton icon={Trash2} variant="danger" onClick={handleDelete} />
</ButtonGroup>
```

### Badges

```typescript
import { StatusBadge, TagBadge } from '@/components/design-system';

<StatusBadge status="success">Completed</StatusBadge>
<StatusBadge status="error">Failed</StatusBadge>

<TagBadge onRemove={() => removeTag('python')}>
  python
</TagBadge>
```

### Overlays

```typescript
import { Dialog, Toast, Dropdown, Tabs, Tooltip } from '@/components/design-system';

// Dialog
<Dialog
  open={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Action"
  description="This action cannot be undone"
  size="md"
  footer={
    <>
      <ActionButton variant="secondary" onClick={() => setIsOpen(false)}>
        Cancel
      </ActionButton>
      <ActionButton variant="danger" onClick={handleConfirm}>
        Delete
      </ActionButton>
    </>
  }
>
  <p>Are you sure you want to delete this item?</p>
</Dialog>

// Toast
import { useToastActions } from '@/components/design-system';

const toast = useToastActions();
toast.success('Saved successfully!');
toast.error('Failed to save');

// Dropdown
<Dropdown
  trigger={<ActionButton>Options</ActionButton>}
  items={[
    { id: '1', label: 'Edit', icon: Edit, onClick: handleEdit },
    { id: '2', label: 'Delete', icon: Trash, onClick: handleDelete, danger: true },
  ]}
/>

// Tabs
<Tabs
  items={[
    { id: 'overview', label: 'Overview', content: <Overview /> },
    { id: 'settings', label: 'Settings', content: <Settings /> },
  ]}
  defaultTab="overview"
/>

// Tooltip
<Tooltip content="Click to edit">
  <IconButton icon={Edit} />
</Tooltip>
```

## 🚀 Extraction Readiness

This design system is structured for extraction:

### Package Structure

```json
{
  "name": "@arkham/design-system",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "exports": {
    ".": "./dist/index.js",
    "./tokens": "./dist/tokens.js",
    "./forms": "./dist/forms/index.js",
    "./buttons": "./dist/buttons/index.js",
    "./badges": "./dist/badges/index.js",
    "./overlay": "./dist/overlay/index.js"
  },
  "peerDependencies": {
    "react": "^18.0.0",
    "lucide-react": "^0.x"
  }
}
```

### External Dependencies

Minimal external dependencies:
- **React** (peer dependency)
- **lucide-react** (peer dependency, for icons)
- **Utility function**: `cn()` - can be included or provided by consumer

### CSS Dependencies

Uses Tailwind CSS classes - consumers must:
1. Install Tailwind CSS
2. Include design system's Tailwind config
3. Ensure CSS variables are defined (`--color-accent`, etc.)

## 🎨 Theming

The design system uses CSS variables for theming:

```css
:root {
  --color-accent: #6366f1;
  --color-background: #ffffff;
  --color-text: #111827;
  --color-border: #e5e7eb;
  /* ... more variables */
}

.dark {
  --color-accent: #818cf8;
  --color-background: #111827;
  --color-text: #f9fafb;
  --color-border: #374151;
  /* ... more variables */
}
```

## 📝 Best Practices

1. **Always use tokens** - Don't hardcode values
2. **Use provided variants** - Don't create custom styles
3. **Compose components** - Build complex UIs from simple components
4. **Follow prop patterns** - Size, variant, disabled, etc.
5. **Maintain consistency** - If it looks different, there should be a reason

## 🔄 Migration from Inline Styles

When migrating existing code:

```typescript
// ❌ Before
<input
  type="text"
  className="px-3 py-2 bg-background border border-border rounded-lg text-sm"
  value={value}
  onChange={(e) => setValue(e.target.value)}
/>

// ✅ After
<PropertyInput
  value={value}
  onChange={(value) => setValue(value)}
/>
```

## 🛠️ Maintenance

When adding new components:
1. Use design tokens
2. Provide size/variant props
3. Support disabled state
4. Add TypeScript types
5. Document with JSDoc
6. Export from barrel file

## 📦 Publishing Checklist

Before extracting to separate package:
1. ✅ All components use tokens
2. ✅ TypeScript types complete
3. ✅ Peer dependencies documented
4. ✅ Build configuration set up
5. ✅ README complete
6. ⬜ Unit tests added
7. ⬜ Storybook documentation
8. ⬜ Changelog maintained

## 🤝 Contributing

When modifying the design system:
1. Propose changes via RFC
2. Ensure backward compatibility
3. Update documentation
4. Version appropriately (semver)
5. Communicate breaking changes
