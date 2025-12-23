# Design System Forms

Reusable form components extracted from multiple components across the codebase.

## Components

### PropertyInput
Text, number, url, email, and color inputs with optional prefix/suffix labels.

```tsx
import { PropertyInput } from '@/components/design-system/forms';

<PropertyInput
  label="Port"
  value={port}
  onChange={setPort}
  type="number"
  suffix="px"
  helperText="Enter port number"
/>
```

### PropertySelect
Dropdown select with icon support.

```tsx
import { PropertySelect } from '@/components/design-system/forms';

<PropertySelect
  label="Database Type"
  value={dbType}
  onChange={setDbType}
  options={[
    { value: 'postgres', label: 'PostgreSQL', icon: '🐘' },
    { value: 'mysql', label: 'MySQL', icon: '🐬' },
  ]}
/>
```

### PropertyToggle
Toggle switch for boolean values.

```tsx
import { PropertyToggle } from '@/components/design-system/forms';

<PropertyToggle
  label="Enable SSL"
  value={sslEnabled}
  onChange={setSslEnabled}
  helperText="Use encrypted connection"
/>
```

### PropertySection
Collapsible section wrapper for grouping related properties.

```tsx
import { PropertySection } from '@/components/design-system/forms';

<PropertySection title="Advanced" icon={<Settings />}>
  {/* Form fields here */}
</PropertySection>
```

### PropertyTextarea
Multi-line text input with optional markdown toolbar.

```tsx
import { PropertyTextarea } from '@/components/design-system/forms';

<PropertyTextarea
  label="Description"
  value={description}
  onChange={setDescription}
  rows={6}
  showToolbar={true}
/>
```

### PropertyColorPicker
Color picker with preset colors and hex input.

```tsx
import { PropertyColorPicker } from '@/components/design-system/forms';

<PropertyColorPicker
  label="Background Color"
  value={bgColor}
  onChange={setBgColor}
  presets={['#3b82f6', '#10b981', '#ef4444']}
/>
```

## Usage in Existing Components

These components can now be imported and reused in:
- ValidationTab
- SchemaTab
- MemoryNode
- AnalyticsNode
- And any other form-heavy components

## Benefits

- **Consistency**: All forms look and behave the same
- **Accessibility**: Built-in ARIA labels and focus management
- **Dark Mode**: Automatic dark mode support
- **Type Safety**: Full TypeScript support
- **Maintainability**: Update once, apply everywhere
