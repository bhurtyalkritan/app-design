/**
 * DropdownMenu Component
 * Action dropdown menu
 */

import React, { useState, useRef, useEffect } from 'react';

export interface DropdownMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  disabled?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

export interface DropdownMenuGroup {
  label?: string;
  items: DropdownMenuItem[];
}

export interface DropdownMenuProps {
  /** Trigger element */
  trigger: React.ReactNode;
  /** Menu items or groups */
  items: DropdownMenuItem[] | DropdownMenuGroup[];
  /** Alignment of dropdown */
  align?: 'left' | 'right';
  /** Side of dropdown */
  side?: 'top' | 'bottom';
  /** Width */
  width?: number | 'auto' | 'trigger';
  /** Custom className */
  className?: string;
}

const isGrouped = (items: DropdownMenuItem[] | DropdownMenuGroup[]): items is DropdownMenuGroup[] => {
  return items.length > 0 && 'items' in items[0];
};

export const DropdownMenu: React.FC<DropdownMenuProps> = ({
  trigger,
  items,
  align = 'left',
  side = 'bottom',
  width = 'auto',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const handleItemClick = (item: DropdownMenuItem) => {
    if (!item.disabled) {
      item.onClick?.();
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const widthStyle = width === 'trigger' 
    ? { width: triggerRef.current?.offsetWidth }
    : width === 'auto' 
    ? { minWidth: '12rem' }
    : { width };

  const renderItem = (item: DropdownMenuItem) => (
    <button
      key={item.id}
      type="button"
      onClick={() => handleItemClick(item)}
      disabled={item.disabled}
      className={`w-full flex items-center gap-2 px-3 py-2 text-sm text-left transition-colors ${
        item.disabled
          ? 'text-gray-400 cursor-not-allowed'
          : item.danger
          ? 'text-red-600 hover:bg-red-50'
          : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      {item.icon && <span className="w-4 h-4">{item.icon}</span>}
      <span className="flex-1">{item.label}</span>
      {item.shortcut && (
        <span className="text-xs text-gray-400 ml-4">{item.shortcut}</span>
      )}
    </button>
  );

  const renderItems = () => {
    if (isGrouped(items)) {
      return items.map((group, groupIndex) => (
        <div key={groupIndex}>
          {group.label && (
            <div className="px-3 py-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              {group.label}
            </div>
          )}
          {group.items.map(renderItem)}
          {groupIndex < items.length - 1 && (
            <div className="my-1 h-px bg-gray-200" />
          )}
        </div>
      ));
    }
    return items.map(renderItem);
  };

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <div ref={triggerRef} onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </div>

      {isOpen && (
        <div
          className={`absolute z-50 bg-white border border-gray-200 rounded-lg shadow-lg py-1 ${
            align === 'right' ? 'right-0' : 'left-0'
          } ${side === 'top' ? 'bottom-full mb-1' : 'top-full mt-1'}`}
          style={widthStyle}
        >
          {renderItems()}
        </div>
      )}
    </div>
  );
};

export default DropdownMenu;
