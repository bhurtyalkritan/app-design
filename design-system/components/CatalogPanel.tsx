'use client';

import React from 'react';
import { Panel, PanelProps } from './Panel';
import { SearchInput } from './SearchInput';
import { ScrollArea } from './ScrollArea';
import { CategorySection } from './CategorySection';
import { DraggableItem } from './DraggableItem';
import { EmptyState } from './EmptyState';

export interface CatalogCategory<T = any> {
  title: string;
  items: T[];
  action?: React.ReactNode;
  emptyState?: {
    description: string;
    icon?: React.ReactNode;
  };
}

export interface CatalogPanelProps<T = any> extends Omit<PanelProps, 'children'> {
  // Search
  searchable?: boolean;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;

  // Categories
  categories: CatalogCategory<T>[];

  // Item rendering
  renderItem: (item: T, category: CatalogCategory<T>) => React.ReactNode;

  // Optional custom content above or below categories
  headerContent?: React.ReactNode;
  footerContent?: React.ReactNode;
}

/**
 * CatalogPanel Component
 * A unified catalog panel for displaying categorized draggable items
 * Used for diagram shapes, circuit gates, node palettes, etc.
 */
export function CatalogPanel<T = any>({
  searchable = true,
  searchPlaceholder = 'Search...',
  searchValue = '',
  onSearchChange,
  categories,
  renderItem,
  headerContent,
  footerContent,
  ...panelProps
}: CatalogPanelProps<T>) {
  const [internalSearchValue, setInternalSearchValue] = React.useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInternalSearchValue(value);
    onSearchChange?.(value);
  };

  const handleSearchClear = () => {
    setInternalSearchValue('');
    onSearchChange?.('');
  };

  const currentSearchValue = searchValue !== undefined ? searchValue : internalSearchValue;

  return (
    <Panel {...panelProps}>
      {/* Search */}
      {searchable && (
        <div className="px-4 py-3 border-b border-border/30">
          <SearchInput
            value={currentSearchValue}
            onChange={handleSearchChange}
            onClear={handleSearchClear}
            placeholder={searchPlaceholder}
          />
        </div>
      )}

      {/* Header Content */}
      {headerContent && (
        <div className="px-4 py-3 border-b border-border/30">
          {headerContent}
        </div>
      )}

      {/* Content */}
      <ScrollArea className="space-y-5">
        {categories.map((category) => (
          <CategorySection
            key={category.title}
            title={category.title}
            action={category.action}
          >
            {category.items.length === 0 && category.emptyState ? (
              <EmptyState
                description={category.emptyState.description}
                icon={category.emptyState.icon}
              />
            ) : (
              category.items.map((item) => renderItem(item, category))
            )}
          </CategorySection>
        ))}
      </ScrollArea>

      {/* Footer Content */}
      {footerContent && (
        <div className="px-4 py-3 border-t border-border/30">
          {footerContent}
        </div>
      )}
    </Panel>
  );
}

/**
 * Helper Components for common catalog patterns
 */

export interface CatalogItemProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  onDoubleClick?: () => void;
  onDragStart?: (e: React.DragEvent) => void;
  draggable?: boolean;
  className?: string;
}

/**
 * CatalogItem - Pre-configured DraggableItem for catalogs
 */
export const CatalogItem: React.FC<CatalogItemProps> = (props) => {
  return <DraggableItem {...props} subtitle={props.subtitle || 'Drag & Drop'} />;
};
