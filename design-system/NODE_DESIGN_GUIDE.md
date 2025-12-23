# Node Design System Guide

## Visual Style (Based on Screenshot Reference)

### Colors
- **Background**: `#1a2332` (dark blue-gray)
- **Border**: `#2d3b4e` (subtle blue-gray)
- **Border (Selected)**: `#4a90e2` (bright blue)
- **Header Background**: `#151e2b` (slightly darker than body)
- **Text Primary**: `white/90` (90% opacity)
- **Text Secondary**: `white/60` (60% opacity) 
- **Text Tertiary**: `white/40` (40% opacity)

### Connection Ports
- **Input Ports** (left side): `bg-emerald-500` (green)
- **Output Ports** (right side): `bg-blue-500` (blue)
- **Port Size**: 16px (w-4 h-4)
- **Port Border**: `border-white/20`
- **Port Shadow**: Matching color shadow on hover

### Typography
- **Node Type/Title**: 14px, font-medium, white/90
- **Subtitle**: 10px, white/50
- **Body Text**: 12px, white/60
- **Metadata**: 10px, white/40
- **Port Labels**: 10px, font-mono, white/60

### Spacing
- **Header Padding**: px-3 py-2 (12px horizontal, 8px vertical)
- **Body Padding**: p-3 (12px all sides)
- **Gap Between Elements**: gap-2 (8px)
- **Port Spacing**: 24px apart for multiple ports

### Borders & Shadows
- **Border Radius**: rounded-lg (8px)
- **Border Width**: 1px (default), no thick borders
- **Shadow**: shadow-md shadow-black/20
- **Selected Shadow**: shadow-lg shadow-blue-500/20

### Status Indicators
- **Running**: Yellow badge, Loader2 icon, animate-spin + animate-pulse
- **Completed**: Green badge, CheckCircle icon
- **Error**: Red badge, AlertCircle icon, animate-pulse
- **Badge Size**: 24px (w-6 h-6)
- **Badge Position**: -top-2 -right-2

### Record Count Badge
- **Background**: bg-blue-500
- **Text**: white, text-xs, font-mono
- **Padding**: px-2 py-1
- **Position**: -top-8 (above node)
- **Format**: "1,000 rows" with toLocaleString()

## Component Usage

### BaseNode
```tsx
<BaseNode
  node={node}
  selected={selected}
  isDragging={isDragging}
  colorScheme="blue" // Not used for background anymore
  width={200}
  minHeight={100}
  onMouseDown={onMouseDown}
  onInputPortMouseUp={onInputPortMouseUp}
  onInputPortMouseEnter={onInputPortMouseEnter}
  onOutputPortMouseDown={onOutputPortMouseDown}
  status="running" | "completed" | "error" | "idle"
  recordCount={1000}
  recordLabel="rows"
>
  {children}
</BaseNode>
```

### NodeHeader
```tsx
<NodeHeader
  icon={DatabaseIcon}
  title="dataset"
  subtitle="Optional subtitle"
  actions={<StatusIcon />}
/>
```

### ConnectionPort
- Automatically styled green (input) or blue (output)
- Port labels appear for multiple ports
- Hover scale and shadow effects

## Node Type Specific Patterns

### Dataset Node
- Icon: Database
- Show: name, row count, field count
- Colors: Blue accents

### Filter Node
- Icon: Filter
- Show: mode, condition (font-mono)
- Colors: Cyan accents

### Join Node
- Icon: GitBranch
- Show: join type, key comparison
- Colors: Green accents

### If Node
- Icon: GitBranch
- Show: condition count, first condition
- Colors: Violet accents

### API Node
- Icon: Zap
- Show: HTTP method, endpoint
- Colors: Purple accents

### Code Node
- Icon: Code
- Show: language, block count
- Colors: Cyan accents

### ML Node
- Icon: Brain
- Show: framework, model type, trained status
- Colors: Violet accents

## Best Practices

1. **Always use BaseNode** as the container
2. **Use NodeHeader** for consistent header layout
3. **Keep text concise** - truncate long values
4. **Show relevant metadata** - row counts, types, keys
5. **Use status indicators** for execution state
6. **Port labels** only for multiple ports
7. **Consistent spacing** - use design system spacing tokens
8. **Monospace fonts** for code/data values
9. **Opacity hierarchy** - 90% > 60% > 40% for text importance
10. **Compact layout** - minimize padding, maximize info density
