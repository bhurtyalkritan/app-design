import React from 'react';
import { ComponentExample } from './types';

// Import statements for all components (will be installed)
const buttonExamples: ComponentExample[] = [
  {
    id: 'action-button',
    name: 'ActionButton',
    category: 'Buttons',
    description: 'Primary action button with multiple variants and sizes',
    importPath: "import { ActionButton } from '@arkham/design-system';",
    code: `<ActionButton variant="primary" size="md">
  Click Me
</ActionButton>

<ActionButton variant="secondary" size="md">
  Secondary
</ActionButton>

<ActionButton variant="danger" size="md">
  Delete
</ActionButton>`,
    preview: () => {
      // Placeholder preview component
      return (
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Click Me
          </button>
          <button className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors">
            Secondary
          </button>
          <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
            Delete
          </button>
        </div>
      );
    },
  },
  {
    id: 'toggle-button',
    name: 'ToggleButton',
    category: 'Buttons',
    description: 'Toggle button for binary state selection',
    importPath: "import { ToggleButton } from '@arkham/design-system';",
    code: `<ToggleButton>
  Toggle Me
</ToggleButton>`,
    preview: () => {
      const [active, setActive] = React.useState(false);
      return (
        <button
          onClick={() => setActive(!active)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            active
              ? 'bg-blue-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          Toggle Me
        </button>
      );
    },
  },
  {
    id: 'floating-action-button',
    name: 'FloatingActionButton',
    category: 'Buttons',
    description: 'Floating action button for primary actions',
    importPath: "import { FloatingActionButton } from '@arkham/design-system';",
    code: `<FloatingActionButton 
  position="bottom-right"
  icon="+"
/>`,
    preview: () => {
      return (
        <div className="relative w-full h-40 bg-gray-900 rounded-lg">
          <button className="absolute bottom-4 right-4 w-14 h-14 bg-blue-600 rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center text-white text-2xl">
            +
          </button>
        </div>
      );
    },
  },
];

const formExamples: ComponentExample[] = [
  {
    id: 'property-input',
    name: 'PropertyInput',
    category: 'Forms',
    description: 'Text input with validation and helper text',
    importPath: "import { PropertyInput } from '@arkham/design-system';",
    code: `<PropertyInput
  label="Email"
  type="email"
  placeholder="Enter your email"
  helperText="We'll never share your email"
/>`,
    preview: () => {
      return (
        <div className="w-full max-w-md space-y-2">
          <label className="block text-sm font-medium text-gray-300">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-400">We'll never share your email</p>
        </div>
      );
    },
  },
  {
    id: 'property-select',
    name: 'PropertySelect',
    category: 'Forms',
    description: 'Dropdown select component',
    importPath: "import { PropertySelect } from '@arkham/design-system';",
    code: `<PropertySelect
  label="Country"
  options={[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' }
  ]}
/>`,
    preview: () => {
      return (
        <div className="w-full max-w-md space-y-2">
          <label className="block text-sm font-medium text-gray-300">Country</label>
          <select className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>United States</option>
            <option>United Kingdom</option>
            <option>Canada</option>
          </select>
        </div>
      );
    },
  },
  {
    id: 'property-toggle',
    name: 'PropertyToggle',
    category: 'Forms',
    description: 'Toggle switch for boolean values',
    importPath: "import { PropertyToggle } from '@arkham/design-system';",
    code: `<PropertyToggle
  label="Enable notifications"
  checked={enabled}
  onChange={setEnabled}
/>`,
    preview: () => {
      const [enabled, setEnabled] = React.useState(false);
      return (
        <div className="flex items-center justify-between w-full max-w-md">
          <span className="text-sm font-medium text-gray-300">Enable notifications</span>
          <button
            onClick={() => setEnabled(!enabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              enabled ? 'bg-blue-600' : 'bg-gray-700'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      );
    },
  },
];

const badgeExamples: ComponentExample[] = [
  {
    id: 'status-badge',
    name: 'StatusBadge',
    category: 'Badges',
    description: 'Status indicator badges with different states',
    importPath: "import { StatusBadge } from '@arkham/design-system';",
    code: `<StatusBadge status="success">Active</StatusBadge>
<StatusBadge status="error">Failed</StatusBadge>
<StatusBadge status="warning">Pending</StatusBadge>
<StatusBadge status="info">Info</StatusBadge>`,
    preview: () => {
      return (
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
            Active
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
            Failed
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
            Pending
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Info
          </span>
        </div>
      );
    },
  },
];

const cardExamples: ComponentExample[] = [
  {
    id: 'card',
    name: 'Card',
    category: 'Cards',
    description: 'Container component with header, content, and footer',
    importPath: "import { Card } from '@arkham/design-system';",
    code: `<Card variant="elevated" padding="lg">
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</Card>`,
    preview: () => {
      return (
        <div className="w-full max-w-md bg-gray-800 border border-gray-700 rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-2">Card Title</h3>
          <p className="text-gray-400">Card content goes here with some descriptive text.</p>
        </div>
      );
    },
  },
];

const utilityExamples: ComponentExample[] = [
  {
    id: 'avatar',
    name: 'Avatar',
    category: 'Utilities',
    description: 'User profile image or initials display',
    importPath: "import { Avatar } from '@arkham/design-system';",
    code: `<Avatar name="John Doe" size="md" />
<Avatar name="Jane Smith" size="lg" status="online" />
<Avatar src="/profile.jpg" size="xl" />`,
    preview: () => {
      return (
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm">
            JD
          </div>
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-white font-semibold">
              JS
            </div>
            <span className="absolute bottom-0 right-0 block w-3 h-3 bg-green-500 rounded-full ring-2 ring-gray-900" />
          </div>
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
            AB
          </div>
        </div>
      );
    },
  },
  {
    id: 'divider',
    name: 'Divider',
    category: 'Utilities',
    description: 'Horizontal or vertical line separator',
    importPath: "import { Divider } from '@arkham/design-system';",
    code: `<Divider spacing="md" />
<Divider label="OR" labelAlign="center" />
<Divider orientation="vertical" />`,
    preview: () => {
      return (
        <div className="w-full space-y-4">
          <div className="h-px bg-gray-700" />
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-700" />
            <span className="text-sm text-gray-400 font-medium">OR</span>
            <div className="flex-1 h-px bg-gray-700" />
          </div>
        </div>
      );
    },
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    category: 'Utilities',
    description: 'Loading placeholder component',
    importPath: "import { Skeleton } from '@arkham/design-system';",
    code: `<Skeleton variant="text" lines={3} />
<Skeleton variant="circular" width="3rem" height="3rem" />
<Skeleton variant="rectangular" height="10rem" />`,
    preview: () => {
      return (
        <div className="w-full space-y-3">
          <div className="h-3 bg-gray-700 rounded animate-pulse" />
          <div className="h-3 bg-gray-700 rounded animate-pulse w-4/5" />
          <div className="h-3 bg-gray-700 rounded animate-pulse w-3/5" />
        </div>
      );
    },
  },
  {
    id: 'rating',
    name: 'Rating',
    category: 'Utilities',
    description: 'Star rating component',
    importPath: "import { Rating } from '@arkham/design-system';",
    code: `<Rating value={4} max={5} readOnly />
<Rating value={rating} onChange={setRating} />
<Rating value={3.5} precision={0.5} showValue />`,
    preview: () => {
      return (
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`w-6 h-6 ${star <= 4 ? 'text-yellow-400' : 'text-gray-600'}`}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          ))}
        </div>
      );
    },
  },
  {
    id: 'data-table',
    name: 'DataTable',
    category: 'Utilities',
    description: 'Advanced data table with sorting and pagination',
    importPath: "import { DataTable } from '@arkham/design-system';",
    code: `<DataTable
  data={users}
  columns={[
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' }
  ]}
  pagination
  searchable
/>`,
    preview: () => {
      return (
        <div className="w-full overflow-x-auto border border-gray-700 rounded-lg">
          <table className="w-full text-sm text-left text-gray-300">
            <thead className="text-xs uppercase bg-gray-800">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-gray-700">
                <td className="px-4 py-3">John Doe</td>
                <td className="px-4 py-3">john@example.com</td>
                <td className="px-4 py-3">Admin</td>
              </tr>
              <tr className="border-t border-gray-700">
                <td className="px-4 py-3">Jane Smith</td>
                <td className="px-4 py-3">jane@example.com</td>
                <td className="px-4 py-3">User</td>
              </tr>
            </tbody>
          </table>
        </div>
      );
    },
  },
];

const typographyExamples: ComponentExample[] = [
  {
    id: 'typography',
    name: 'Typography',
    category: 'Typography',
    description: 'Text component with various styles',
    importPath: "import { Typography } from '@arkham/design-system';",
    code: `<Typography variant="h1">Heading 1</Typography>
<Typography variant="h2">Heading 2</Typography>
<Typography variant="body">Body text</Typography>
<Typography variant="caption">Caption text</Typography>`,
    preview: () => {
      return (
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white">Heading 1</h1>
          <h2 className="text-2xl font-semibold text-white">Heading 2</h2>
          <p className="text-base text-gray-300">Body text with regular weight</p>
          <p className="text-xs text-gray-400">Caption text in smaller size</p>
        </div>
      );
    },
  },
];

const feedbackExamples: ComponentExample[] = [
  {
    id: 'alert',
    name: 'Alert',
    category: 'Feedback',
    description: 'Alert messages with different severities',
    importPath: "import { Alert } from '@arkham/design-system';",
    code: `<Alert severity="success">Operation completed successfully</Alert>
<Alert severity="error">An error occurred</Alert>
<Alert severity="warning">Warning message</Alert>`,
    preview: () => {
      return (
        <div className="space-y-3 w-full">
          <div className="px-4 py-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-sm">
            ✓ Operation completed successfully
          </div>
          <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
            ✕ An error occurred
          </div>
          <div className="px-4 py-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-yellow-400 text-sm">
            ⚠ Warning message
          </div>
        </div>
      );
    },
  },
  {
    id: 'progress',
    name: 'Progress',
    category: 'Feedback',
    description: 'Progress bar component',
    importPath: "import { Progress } from '@arkham/design-system';",
    code: `<Progress value={75} max={100} />
<Progress value={50} variant="success" />
<Progress value={25} variant="warning" />`,
    preview: () => {
      return (
        <div className="space-y-3 w-full">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }} />
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-green-600 h-2 rounded-full" style={{ width: '50%' }} />
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '25%' }} />
          </div>
        </div>
      );
    },
  },
];

const navigationExamples: ComponentExample[] = [
  {
    id: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'Navigation',
    description: 'Breadcrumb navigation component',
    importPath: "import { Breadcrumb } from '@arkham/design-system';",
    code: `<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Details' }
  ]}
/>`,
    preview: () => {
      return (
        <nav className="flex items-center space-x-2 text-sm">
          <a href="#" className="text-blue-400 hover:text-blue-300">Home</a>
          <span className="text-gray-500">/</span>
          <a href="#" className="text-blue-400 hover:text-blue-300">Products</a>
          <span className="text-gray-500">/</span>
          <span className="text-gray-400">Details</span>
        </nav>
      );
    },
  },
  {
    id: 'pagination',
    name: 'Pagination',
    category: 'Navigation',
    description: 'Pagination component for lists and tables',
    importPath: "import { Pagination } from '@arkham/design-system';",
    code: `<Pagination
  currentPage={2}
  totalPages={10}
  onPageChange={setPage}
/>`,
    preview: () => {
      return (
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 text-sm">Previous</button>
          <button className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 text-sm">1</button>
          <button className="px-3 py-1 bg-blue-600 rounded text-sm">2</button>
          <button className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 text-sm">3</button>
          <button className="px-3 py-1 bg-gray-700 rounded hover:bg-gray-600 text-sm">Next</button>
        </div>
      );
    },
  },
];

const layoutExamples: ComponentExample[] = [
  {
    id: 'layout',
    name: 'Layout',
    category: 'Layout',
    description: 'Main application layout with sidebar',
    importPath: "import { Layout } from '@arkham/design-system';",
    code: `<Layout
  sidebar={<Sidebar />}
  header={<Header />}
>
  <MainContent />
</Layout>`,
    preview: () => {
      return (
        <div className="w-full h-48 bg-gray-900 rounded-lg border border-gray-700 flex">
          <div className="w-16 bg-gray-800 border-r border-gray-700" />
          <div className="flex-1 flex flex-col">
            <div className="h-12 bg-gray-800 border-b border-gray-700" />
            <div className="flex-1 p-4">
              <div className="h-full bg-gray-800 rounded" />
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'accordion',
    name: 'Accordion',
    category: 'Layout',
    description: 'Expandable accordion sections',
    importPath: "import { Accordion } from '@arkham/design-system';",
    code: `<Accordion
  items={[
    { id: '1', title: 'Section 1', content: 'Content 1' },
    { id: '2', title: 'Section 2', content: 'Content 2' },
  ]}
  allowMultiple
/>`,
    preview: () => {
      const [open, setOpen] = React.useState<string | null>('1');
      return (
        <div className="w-full border border-gray-300 rounded-lg divide-y divide-gray-200">
          <div>
            <button onClick={() => setOpen(open === '1' ? null : '1')} className="w-full px-4 py-3 text-left font-medium flex justify-between items-center">
              Section 1
              <span className={`transition-transform ${open === '1' ? 'rotate-180' : ''}`}>▼</span>
            </button>
            {open === '1' && <div className="px-4 py-3 text-gray-600">This is the content for section 1.</div>}
          </div>
          <div>
            <button onClick={() => setOpen(open === '2' ? null : '2')} className="w-full px-4 py-3 text-left font-medium flex justify-between items-center">
              Section 2
              <span className={`transition-transform ${open === '2' ? 'rotate-180' : ''}`}>▼</span>
            </button>
            {open === '2' && <div className="px-4 py-3 text-gray-600">This is the content for section 2.</div>}
          </div>
        </div>
      );
    },
  },
  {
    id: 'stack',
    name: 'Stack',
    category: 'Layout',
    description: 'Flexbox stack layout with spacing',
    importPath: "import { Stack, HStack, VStack } from '@arkham/design-system';",
    code: `<HStack spacing="md">
  <Box>Item 1</Box>
  <Box>Item 2</Box>
</HStack>

<VStack spacing="lg" align="center">
  <Box>Item 1</Box>
  <Box>Item 2</Box>
</VStack>`,
    preview: () => {
      return (
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded">Item 1</div>
            <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded">Item 2</div>
            <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded">Item 3</div>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <div className="px-4 py-2 bg-green-100 text-green-700 rounded">Stacked 1</div>
            <div className="px-4 py-2 bg-green-100 text-green-700 rounded">Stacked 2</div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'grid',
    name: 'Grid',
    category: 'Layout',
    description: 'Responsive grid layout',
    importPath: "import { Grid, GridItem } from '@arkham/design-system';",
    code: `<Grid cols={3} gap="md">
  <GridItem>Cell 1</GridItem>
  <GridItem colSpan={2}>Cell 2</GridItem>
  <GridItem>Cell 3</GridItem>
</Grid>`,
    preview: () => {
      return (
        <div className="grid grid-cols-3 gap-3">
          <div className="p-4 bg-purple-100 text-purple-700 rounded text-center">1</div>
          <div className="p-4 bg-purple-100 text-purple-700 rounded text-center col-span-2">2 (span 2)</div>
          <div className="p-4 bg-purple-100 text-purple-700 rounded text-center">3</div>
          <div className="p-4 bg-purple-100 text-purple-700 rounded text-center">4</div>
          <div className="p-4 bg-purple-100 text-purple-700 rounded text-center">5</div>
        </div>
      );
    },
  },
];

// New Form Components
const advancedFormExamples: ComponentExample[] = [
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'Forms',
    description: 'Checkbox with label and group support',
    importPath: "import { Checkbox, CheckboxGroup } from '@arkham/design-system';",
    code: `<Checkbox label="Accept terms" />
<CheckboxGroup
  options={['Option A', 'Option B', 'Option C']}
  value={selected}
  onChange={setSelected}
/>`,
    preview: () => {
      const [checked, setChecked] = React.useState(true);
      return (
        <div className="space-y-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="w-4 h-4 rounded border-gray-300" />
            <span>Accept terms and conditions</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
            <span>Subscribe to newsletter</span>
          </label>
        </div>
      );
    },
  },
  {
    id: 'radio',
    name: 'Radio',
    category: 'Forms',
    description: 'Radio button group',
    importPath: "import { Radio, RadioGroup } from '@arkham/design-system';",
    code: `<RadioGroup
  name="plan"
  options={[
    { value: 'free', label: 'Free' },
    { value: 'pro', label: 'Pro' },
    { value: 'enterprise', label: 'Enterprise' }
  ]}
  value={plan}
  onChange={setPlan}
/>`,
    preview: () => {
      const [value, setValue] = React.useState('pro');
      return (
        <div className="space-y-2">
          {['free', 'pro', 'enterprise'].map((opt) => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="plan" checked={value === opt} onChange={() => setValue(opt)} className="w-4 h-4" />
              <span className="capitalize">{opt}</span>
            </label>
          ))}
        </div>
      );
    },
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'Forms',
    description: 'Toggle switch component',
    importPath: "import { Switch } from '@arkham/design-system';",
    code: `<Switch
  checked={enabled}
  onChange={setEnabled}
  label="Dark mode"
/>`,
    preview: () => {
      const [enabled, setEnabled] = React.useState(true);
      return (
        <div className="flex items-center gap-3">
          <button
            onClick={() => setEnabled(!enabled)}
            className={`relative w-11 h-6 rounded-full transition-colors ${enabled ? 'bg-blue-600' : 'bg-gray-300'}`}
          >
            <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${enabled ? 'left-6' : 'left-1'}`} />
          </button>
          <span>Dark mode</span>
        </div>
      );
    },
  },
  {
    id: 'slider',
    name: 'Slider',
    category: 'Forms',
    description: 'Range slider with labels',
    importPath: "import { Slider, RangeSlider } from '@arkham/design-system';",
    code: `<Slider min={0} max={100} value={50} onChange={setValue} />
<RangeSlider min={0} max={1000} value={[200, 800]} />`,
    preview: () => {
      const [value, setValue] = React.useState(60);
      return (
        <div className="w-full space-y-4">
          <input type="range" min="0" max="100" value={value} onChange={(e) => setValue(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
          <div className="text-center text-sm text-gray-600">Value: {value}</div>
        </div>
      );
    },
  },
  {
    id: 'select',
    name: 'Select',
    category: 'Forms',
    description: 'Enhanced dropdown select',
    importPath: "import { Select } from '@arkham/design-system';",
    code: `<Select
  options={[
    { value: 'react', label: 'React' },
    { value: 'vue', label: 'Vue' },
    { value: 'angular', label: 'Angular' }
  ]}
  placeholder="Select framework"
  searchable
  clearable
/>`,
    preview: () => {
      return (
        <div className="w-full max-w-xs">
          <div className="relative">
            <select className="w-full h-10 px-3 pr-10 border border-gray-300 rounded-lg bg-white appearance-none">
              <option value="">Select framework</option>
              <option value="react">React</option>
              <option value="vue">Vue</option>
              <option value="angular">Angular</option>
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">▼</span>
          </div>
        </div>
      );
    },
  },
  {
    id: 'combobox',
    name: 'Combobox',
    category: 'Forms',
    description: 'Searchable select with autocomplete',
    importPath: "import { Combobox } from '@arkham/design-system';",
    code: `<Combobox
  options={countries}
  placeholder="Search countries..."
  allowCreate
  onChange={setCountry}
/>`,
    preview: () => {
      return (
        <div className="w-full max-w-xs">
          <div className="relative">
            <input type="text" placeholder="Type to search..." className="w-full h-10 px-3 pr-10 border border-gray-300 rounded-lg" />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">🔍</span>
          </div>
        </div>
      );
    },
  },
  {
    id: 'date-picker',
    name: 'DatePicker',
    category: 'Forms',
    description: 'Date selection with calendar popup',
    importPath: "import { DatePicker } from '@arkham/design-system';",
    code: `<DatePicker
  value={date}
  onChange={setDate}
  format="MM/dd/yyyy"
  minDate={new Date()}
/>`,
    preview: () => {
      return (
        <div className="w-full max-w-xs">
          <div className="flex items-center h-10 px-3 border border-gray-300 rounded-lg bg-white">
            <span className="text-gray-400 mr-2">📅</span>
            <span className="text-gray-500">12/23/2025</span>
          </div>
        </div>
      );
    },
  },
  {
    id: 'time-picker',
    name: 'TimePicker',
    category: 'Forms',
    description: 'Time selection input',
    importPath: "import { TimePicker } from '@arkham/design-system';",
    code: `<TimePicker
  value={time}
  onChange={setTime}
  format="12"
  minuteStep={15}
/>`,
    preview: () => {
      return (
        <div className="w-full max-w-xs">
          <div className="flex items-center h-10 px-3 border border-gray-300 rounded-lg bg-white">
            <span className="text-gray-400 mr-2">🕐</span>
            <span className="text-gray-500">10:30 AM</span>
          </div>
        </div>
      );
    },
  },
  {
    id: 'file-upload',
    name: 'FileUpload',
    category: 'Forms',
    description: 'File upload with drag and drop',
    importPath: "import { FileUpload } from '@arkham/design-system';",
    code: `<FileUpload
  accept="image/*"
  multiple
  maxSize={5 * 1024 * 1024}
  onChange={setFiles}
/>`,
    preview: () => {
      return (
        <div className="w-full border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
          <div className="text-4xl mb-2">📁</div>
          <p className="text-sm font-medium">Drop files here or click to upload</p>
          <p className="text-xs text-gray-500 mt-1">Max file size: 5MB</p>
        </div>
      );
    },
  },
  {
    id: 'pin-input',
    name: 'PinInput',
    category: 'Forms',
    description: 'OTP/PIN code input',
    importPath: "import { PinInput } from '@arkham/design-system';",
    code: `<PinInput
  length={6}
  onComplete={handleVerify}
  mask
/>`,
    preview: () => {
      return (
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <input
              key={i}
              type="text"
              maxLength={1}
              className="w-10 h-12 text-center text-lg font-bold border border-gray-300 rounded-lg"
              defaultValue={i <= 3 ? '•' : ''}
            />
          ))}
        </div>
      );
    },
  },
  {
    id: 'tag-input',
    name: 'TagInput',
    category: 'Forms',
    description: 'Input with tag chips',
    importPath: "import { TagInput } from '@arkham/design-system';",
    code: `<TagInput
  value={tags}
  onChange={setTags}
  placeholder="Add tags..."
  maxTags={5}
/>`,
    preview: () => {
      return (
        <div className="flex flex-wrap items-center gap-2 p-2 border border-gray-300 rounded-lg bg-white min-h-10">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 text-sm rounded">
            React <button className="hover:text-blue-900">×</button>
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 text-sm rounded">
            TypeScript <button className="hover:text-blue-900">×</button>
          </span>
          <input type="text" placeholder="Add tag..." className="flex-1 min-w-20 outline-none text-sm" />
        </div>
      );
    },
  },
];

// New Overlay Components  
const overlayExamples: ComponentExample[] = [
  {
    id: 'modal',
    name: 'Modal',
    category: 'Overlay',
    description: 'Dialog modal with backdrop',
    importPath: "import { Modal } from '@arkham/design-system';",
    code: `<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Action"
>
  <p>Are you sure you want to continue?</p>
</Modal>`,
    preview: () => {
      return (
        <div className="relative w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 rounded-lg" />
          <div className="relative bg-white rounded-lg shadow-xl p-6 w-80">
            <h3 className="text-lg font-semibold mb-2">Confirm Action</h3>
            <p className="text-gray-600 text-sm mb-4">Are you sure you want to continue?</p>
            <div className="flex gap-2 justify-end">
              <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Confirm</button>
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'drawer',
    name: 'Drawer',
    category: 'Overlay',
    description: 'Slide-in panel from edges',
    importPath: "import { Drawer } from '@arkham/design-system';",
    code: `<Drawer
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  position="right"
  size="md"
>
  <DrawerContent />
</Drawer>`,
    preview: () => {
      return (
        <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-48 bg-white shadow-xl p-4">
            <h3 className="text-lg font-semibold mb-4">Drawer Title</h3>
            <div className="space-y-2">
              <div className="h-8 bg-gray-100 rounded" />
              <div className="h-8 bg-gray-100 rounded" />
              <div className="h-8 bg-gray-100 rounded" />
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'popover',
    name: 'Popover',
    category: 'Overlay',
    description: 'Floating content anchored to trigger',
    importPath: "import { Popover } from '@arkham/design-system';",
    code: `<Popover
  trigger={<Button>Open Menu</Button>}
  position="bottom"
>
  <PopoverContent />
</Popover>`,
    preview: () => {
      return (
        <div className="flex flex-col items-center gap-2">
          <button className="px-4 py-2 bg-gray-200 rounded-lg">Click me</button>
          <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-4">
            <p className="text-sm">Popover content here</p>
          </div>
        </div>
      );
    },
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    category: 'Overlay',
    description: 'Hover tooltip with positioning',
    importPath: "import { Tooltip } from '@arkham/design-system';",
    code: `<Tooltip content="Helpful hint" position="top">
  <Button>Hover me</Button>
</Tooltip>`,
    preview: () => {
      return (
        <div className="flex flex-col items-center gap-2">
          <div className="px-3 py-1 bg-gray-900 text-white text-xs rounded">Helpful hint</div>
          <button className="px-4 py-2 bg-gray-200 rounded-lg">Hover me</button>
        </div>
      );
    },
  },
];

// New Utility Components
const newUtilityExamples: ComponentExample[] = [
  {
    id: 'chip',
    name: 'Chip',
    category: 'Utilities',
    description: 'Labeled chip/tag component',
    importPath: "import { Chip } from '@arkham/design-system';",
    code: `<Chip label="React" variant="primary" />
<Chip label="Vue" removable onRemove={handleRemove} />
<Chip label="New" variant="success" icon={<Star />} />`,
    preview: () => {
      return (
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">React</span>
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
            Vue <button className="hover:text-green-900">×</button>
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
            ⭐ Featured
          </span>
        </div>
      );
    },
  },
  {
    id: 'avatar-group',
    name: 'AvatarGroup',
    category: 'Utilities',
    description: 'Stacked avatars display',
    importPath: "import { AvatarGroup } from '@arkham/design-system';",
    code: `<AvatarGroup
  avatars={users}
  max={4}
  size="md"
/>`,
    preview: () => {
      return (
        <div className="flex -space-x-3">
          <div className="w-10 h-10 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-white font-semibold text-sm">JD</div>
          <div className="w-10 h-10 rounded-full bg-purple-500 border-2 border-white flex items-center justify-center text-white font-semibold text-sm">AK</div>
          <div className="w-10 h-10 rounded-full bg-pink-500 border-2 border-white flex items-center justify-center text-white font-semibold text-sm">MR</div>
          <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-gray-600 font-semibold text-sm">+5</div>
        </div>
      );
    },
  },
  {
    id: 'timeline',
    name: 'Timeline',
    category: 'Utilities',
    description: 'Chronological timeline display',
    importPath: "import { Timeline } from '@arkham/design-system';",
    code: `<Timeline
  items={[
    { id: '1', title: 'Order placed', status: 'completed' },
    { id: '2', title: 'Processing', status: 'current' },
    { id: '3', title: 'Shipped', status: 'upcoming' },
  ]}
/>`,
    preview: () => {
      return (
        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 bg-green-500 rounded-full" />
              <div className="w-0.5 h-8 bg-green-500" />
            </div>
            <div><p className="font-medium">Order placed</p><p className="text-xs text-gray-500">Dec 20</p></div>
          </div>
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 bg-blue-500 rounded-full ring-4 ring-blue-100" />
              <div className="w-0.5 h-8 bg-gray-200" />
            </div>
            <div><p className="font-medium">Processing</p><p className="text-xs text-gray-500">Dec 21</p></div>
          </div>
          <div className="flex gap-3">
            <div className="w-4 h-4 bg-gray-300 rounded-full" />
            <div><p className="text-gray-400">Shipped</p></div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'empty-state',
    name: 'EmptyState',
    category: 'Utilities',
    description: 'No data placeholder',
    importPath: "import { EmptyState } from '@arkham/design-system';",
    code: `<EmptyState
  title="No results found"
  description="Try adjusting your search"
  action={{ label: 'Clear filters', onClick: handleClear }}
/>`,
    preview: () => {
      return (
        <div className="text-center py-8">
          <div className="text-4xl mb-3">📭</div>
          <h3 className="text-lg font-medium mb-1">No results found</h3>
          <p className="text-gray-500 text-sm mb-4">Try adjusting your search or filters</p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Clear filters</button>
        </div>
      );
    },
  },
  {
    id: 'kbd',
    name: 'KBD',
    category: 'Utilities',
    description: 'Keyboard shortcut display',
    importPath: "import { KBD, KeyboardShortcut } from '@arkham/design-system';",
    code: `<KBD>⌘</KBD>
<KeyboardShortcut keys={['Ctrl', 'Shift', 'P']} />`,
    preview: () => {
      return (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono shadow-sm">⌘</kbd>
            <span className="text-gray-400">+</span>
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono shadow-sm">K</kbd>
          </div>
          <div className="flex items-center gap-1">
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono shadow-sm">Ctrl</kbd>
            <span className="text-gray-400">+</span>
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono shadow-sm">Shift</kbd>
            <span className="text-gray-400">+</span>
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-sm font-mono shadow-sm">P</kbd>
          </div>
        </div>
      );
    },
  },
  {
    id: 'code',
    name: 'Code',
    category: 'Utilities',
    description: 'Inline and block code display',
    importPath: "import { Code, CodeBlock } from '@arkham/design-system';",
    code: `<Code>npm install</Code>
<CodeBlock
  code={codeString}
  language="typescript"
  showLineNumbers
/>`,
    preview: () => {
      return (
        <div className="space-y-3">
          <p>Run <code className="px-1.5 py-0.5 bg-gray-100 text-pink-600 rounded text-sm font-mono">npm install</code> to install</p>
          <div className="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-sm">
            <div className="flex gap-4"><span className="text-gray-500">1</span><span className="text-blue-400">const</span> app = express();</div>
            <div className="flex gap-4"><span className="text-gray-500">2</span>app.listen(<span className="text-yellow-300">3000</span>);</div>
          </div>
        </div>
      );
    },
  },
];

// New Typography Components
const newTypographyExamples: ComponentExample[] = [
  {
    id: 'heading',
    name: 'Heading',
    category: 'Typography',
    description: 'Heading levels with variants',
    importPath: "import { Heading } from '@arkham/design-system';",
    code: `<Heading as="h1" size="4xl">Page Title</Heading>
<Heading as="h2" color="muted">Section Title</Heading>`,
    preview: () => {
      return (
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Page Title</h1>
          <h2 className="text-2xl font-semibold text-gray-500">Section Title</h2>
          <h3 className="text-xl font-medium">Subsection</h3>
        </div>
      );
    },
  },
  {
    id: 'text',
    name: 'Text',
    category: 'Typography',
    description: 'Body text with styles',
    importPath: "import { Text } from '@arkham/design-system';",
    code: `<Text size="lg">Large text</Text>
<Text color="muted" italic>Muted italic</Text>
<Text lineClamp={2}>Truncated long text...</Text>`,
    preview: () => {
      return (
        <div className="space-y-2">
          <p className="text-lg">Large body text</p>
          <p className="text-gray-500 italic">Muted italic text</p>
          <p className="text-sm text-gray-600 line-through">Strikethrough text</p>
        </div>
      );
    },
  },
  {
    id: 'label',
    name: 'Label',
    category: 'Typography',
    description: 'Form label with required indicator',
    importPath: "import { Label } from '@arkham/design-system';",
    code: `<Label htmlFor="email" required>Email</Label>
<Label helper="Enter your work email" tooltip="Required for verification">
  Work Email
</Label>`,
    preview: () => {
      return (
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium">Email <span className="text-red-500">*</span></label>
          </div>
          <div>
            <label className="text-sm font-medium flex items-center gap-1">
              Work Email
              <span className="text-gray-400 cursor-help" title="Required for verification">ⓘ</span>
            </label>
            <p className="text-xs text-gray-500">Enter your work email</p>
          </div>
        </div>
      );
    },
  },
  {
    id: 'link',
    name: 'Link',
    category: 'Typography',
    description: 'Anchor links with variants',
    importPath: "import { Link } from '@arkham/design-system';",
    code: `<Link href="/about">About Us</Link>
<Link href="https://example.com" external>External Link</Link>`,
    preview: () => {
      return (
        <div className="space-y-2">
          <a href="#" className="text-blue-600 hover:underline">About Us</a>
          <a href="#" className="text-blue-600 hover:underline flex items-center gap-1">
            External Link <span className="text-xs">↗</span>
          </a>
        </div>
      );
    },
  },
  {
    id: 'blockquote',
    name: 'Blockquote',
    category: 'Typography',
    description: 'Styled blockquotes',
    importPath: "import { Blockquote } from '@arkham/design-system';",
    code: `<Blockquote cite="Steve Jobs">
  Design is not just what it looks like, it's how it works.
</Blockquote>`,
    preview: () => {
      return (
        <blockquote className="border-l-4 border-gray-300 pl-4 py-2">
          <p className="italic text-gray-700">"Design is not just what it looks like and feels like. Design is how it works."</p>
          <footer className="mt-2 text-sm text-gray-500">— Steve Jobs</footer>
        </blockquote>
      );
    },
  },
];

// New Feedback Components
const newFeedbackExamples: ComponentExample[] = [
  {
    id: 'spinner',
    name: 'Spinner',
    category: 'Feedback',
    description: 'Loading spinner animation',
    importPath: "import { Spinner } from '@arkham/design-system';",
    code: `<Spinner size="md" />
<Spinner size="lg" color="primary" />`,
    preview: () => {
      return (
        <div className="flex items-center gap-4">
          <div className="w-6 h-6 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
          <div className="w-8 h-8 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
          <div className="w-10 h-10 border-3 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
        </div>
      );
    },
  },
  {
    id: 'progress-bar',
    name: 'ProgressBar',
    category: 'Feedback',
    description: 'Linear progress indicator',
    importPath: "import { ProgressBar } from '@arkham/design-system';",
    code: `<ProgressBar value={75} />
<ProgressBar value={50} striped animated />
<ProgressBar indeterminate />`,
    preview: () => {
      return (
        <div className="space-y-4 w-full">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full" style={{ width: '75%' }} />
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-green-600 rounded-full bg-gradient-to-r from-green-500 to-green-600 bg-[length:20px_20px]" style={{ width: '50%' }} />
          </div>
        </div>
      );
    },
  },
  {
    id: 'snackbar',
    name: 'Snackbar',
    category: 'Feedback',
    description: 'Action-enabled notifications',
    importPath: "import { Snackbar } from '@arkham/design-system';",
    code: `<Snackbar
  message="Item deleted"
  action={{ label: 'Undo', onClick: handleUndo }}
  duration={5000}
/>`,
    preview: () => {
      return (
        <div className="w-full flex justify-center">
          <div className="flex items-center gap-4 px-4 py-3 bg-gray-800 text-white rounded-lg shadow-lg">
            <span>Item deleted successfully</span>
            <button className="text-blue-400 hover:text-blue-300 font-medium">Undo</button>
          </div>
        </div>
      );
    },
  },
];

// Combine all examples
export const allComponents: ComponentExample[] = [
  ...buttonExamples,
  ...formExamples,
  ...advancedFormExamples,
  ...badgeExamples,
  ...cardExamples,
  ...overlayExamples,
  ...utilityExamples,
  ...newUtilityExamples,
  ...typographyExamples,
  ...newTypographyExamples,
  ...feedbackExamples,
  ...newFeedbackExamples,
  ...navigationExamples,
  ...layoutExamples,
];
