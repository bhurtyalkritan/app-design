// Component metadata for the gallery
export interface ComponentExample {
  id: string;
  name: string;
  category: string;
  description: string;
  importPath: string;
  code: string;
  preview: React.ComponentType<any>;
  props?: Record<string, any>;
}

export const categories = [
  'All',
  'Buttons',
  'Forms',
  'Badges',
  'Cards',
  'Overlay',
  'Typography',
  'Feedback',
  'Navigation',
  'Utilities',
  'Layout',
] as const;

export type Category = typeof categories[number];
