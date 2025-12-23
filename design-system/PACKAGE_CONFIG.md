# Design System Package Configuration

This directory contains the configuration files needed to package the design system as a standalone npm package.

## Build Configuration

### tsup.config.ts

```typescript
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: [
    'index.ts',
    'tokens.ts',
    'forms/index.ts',
    'buttons/index.ts',
    'badges/index.ts',
    'overlay/index.ts',
    'layout/index.ts',
    'typography/index.ts',
  ],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom', 'lucide-react'],
});
```

## TypeScript Configuration

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020", "DOM"],
    "jsx": "react-jsx",
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "./dist",
    "rootDir": ".",
    "strict": true,
    "moduleResolution": "bundler",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["./**/*.ts", "./**/*.tsx"],
  "exclude": ["node_modules", "dist"]
}
```

## Installation in Consumer Projects

### 1. Install the package

```bash
npm install @arkham/design-system
# or
yarn add @arkham/design-system
# or
pnpm add @arkham/design-system
```

### 2. Install peer dependencies

```bash
npm install react react-dom lucide-react
```

### 3. Configure Tailwind CSS

Add to your `tailwind.config.js`:

```javascript
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@arkham/design-system/dist/**/*.{js,mjs}',
  ],
  theme: {
    extend: {
      colors: {
        // Define CSS variables used by the design system
        accent: 'var(--color-accent)',
        background: 'var(--color-background)',
        card: 'var(--color-card)',
        border: 'var(--color-border)',
        text: 'var(--color-text)',
        // ... more colors
      },
    },
  },
};
```

### 4. Define CSS Variables

Add to your global CSS:

```css
:root {
  --color-accent: #6366f1;
  --color-accent-hover: #4f46e5;
  --color-background: #ffffff;
  --color-card: #f9fafb;
  --color-border: #e5e7eb;
  --color-text: #111827;
  --color-text-subtle: #6b7280;
  --color-text-disabled: #9ca3af;
  /* ... more variables */
}

.dark {
  --color-accent: #818cf8;
  --color-accent-hover: #a5b4fc;
  --color-background: #111827;
  --color-card: #1f2937;
  --color-border: #374151;
  --color-text: #f9fafb;
  --color-text-subtle: #d1d5db;
  --color-text-disabled: #6b7280;
  /* ... more variables */
}
```

### 5. Use Components

```typescript
import { 
  ActionButton, 
  PropertyInput, 
  Dialog,
  useToast 
} from '@arkham/design-system';

// Or import specific modules
import { ActionButton } from '@arkham/design-system/buttons';
import { PropertyInput } from '@arkham/design-system/forms';
import { Dialog } from '@arkham/design-system/overlay';
```

## Publishing Workflow

### 1. Version Bump

```bash
npm version patch  # or minor, or major
```

### 2. Build

```bash
npm run build
```

### 3. Publish

```bash
npm publish
```

## Tree Shaking

The package is optimized for tree shaking:

```typescript
// Only imports the button code
import { ActionButton } from '@arkham/design-system/buttons';

// Imports everything (not recommended)
import { ActionButton } from '@arkham/design-system';
```

## Bundle Size

Approximate sizes (gzipped):
- Full package: ~15KB
- Buttons only: ~2KB
- Forms only: ~4KB
- Overlay only: ~6KB
- Tokens only: ~1KB

## Development

When developing the design system:

1. **Local Development**: Use `npm link` or workspace configuration
2. **Testing**: Test in consumer project before publishing
3. **Versioning**: Follow semantic versioning
4. **Breaking Changes**: Major version bump + migration guide

## Required Utilities

The design system requires a `cn()` utility function. Either:

### Option 1: Include in package

```typescript
// utils.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### Option 2: Document as peer dependency

Require consumers to provide their own `cn()` utility.

## License

MIT - See LICENSE file for details
