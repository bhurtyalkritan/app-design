// Dropdown Menu Component
import React, { useState, useRef, useEffect } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Check, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

export interface DropdownMenuItem {
  /** Unique identifier */
  id: string;
  /** Display label */
  label: string;
  /** Optional icon */
  icon?: LucideIcon;
  /** Optional keyboard shortcut display */
  shortcut?: string;
  /** Whether item is disabled */
  disabled?: boolean;
  /** Whether item is selected (shows checkmark) */
  selected?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Nested submenu items */
  submenu?: DropdownMenuItem[];
  /** Visual separator after this item */
  separator?: boolean;
  /** Danger styling (red) */
  danger?: boolean;
}

export interface DropdownMenuProps {
  /** Trigger element (button, etc.) */
  trigger: React.ReactNode;
  /** Menu items */
  items: DropdownMenuItem[];
  /** Alignment of menu relative to trigger */
  align?: 'start' | 'end';
  /** Additional CSS classes */
  className?: string;
  /** Called when menu opens/closes */
  onOpenChange?: (open: boolean) => void;
}

export function DropdownMenu({
  trigger,
  items,
  align = 'start',
  className,
  onOpenChange,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const toggleOpen = () => {
    const newOpen = !open;
    setOpen(newOpen);
    onOpenChange?.(newOpen);
  };

  // Close on outside click
  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        triggerRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        onOpenChange?.(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open, onOpenChange]);

  // Close on escape
  useEffect(() => {
    if (!open) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        onOpenChange?.(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [open, onOpenChange]);

  return (
    <div className="relative inline-block">
      {/* Trigger */}
      <div ref={triggerRef} onClick={toggleOpen}>
        {trigger}
      </div>

      {/* Menu */}
      {open && (
        <div
          ref={menuRef}
          className={cn(
            'absolute mt-2 min-w-[200px] bg-background border border-border rounded-lg shadow-lg',
            'py-1 animate-in fade-in-0 zoom-in-95',
            align === 'end' ? 'right-0' : 'left-0',
            className
          )}
          style={{
            zIndex: tokens.zIndex.dropdown,
            boxShadow: tokens.shadow.lg,
          }}
        >
          {items.map((item, index) => (
            <React.Fragment key={item.id}>
              <DropdownMenuItemComponent
                item={item}
                onClose={() => {
                  setOpen(false);
                  onOpenChange?.(false);
                }}
              />
              {item.separator && index < items.length - 1 && (
                <div className="my-1 h-px bg-border" />
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}

function DropdownMenuItemComponent({
  item,
  onClose,
  isSubmenu = false,
}: {
  item: DropdownMenuItem;
  onClose: () => void;
  isSubmenu?: boolean;
}) {
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const hasSubmenu = item.submenu && item.submenu.length > 0;

  const handleClick = () => {
    if (item.disabled) return;
    if (hasSubmenu) {
      setSubmenuOpen(!submenuOpen);
    } else {
      item.onClick?.();
      onClose();
    }
  };

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        disabled={item.disabled}
        className={cn(
          'w-full px-3 py-2 text-left text-sm transition-colors flex items-center gap-3',
          'hover:bg-card focus:bg-card focus:outline-none',
          item.disabled && 'opacity-50 cursor-not-allowed',
          item.danger && 'text-red-400 hover:bg-red-400/10',
          !item.danger && 'text-text'
        )}
        style={{ fontSize: tokens.fontSize.sm }}
      >
        {/* Selection indicator */}
        <div className="w-4 flex-shrink-0">
          {item.selected && <Check size={16} className="text-accent" />}
        </div>

        {/* Icon */}
        {item.icon && (
          <item.icon size={16} className="flex-shrink-0" />
        )}

        {/* Label */}
        <span className="flex-1 min-w-0 truncate">{item.label}</span>

        {/* Shortcut or submenu indicator */}
        {item.shortcut && !hasSubmenu && (
          <span className="text-xs text-text-subtle font-mono">
            {item.shortcut}
          </span>
        )}
        {hasSubmenu && (
          <ChevronRight size={16} className="flex-shrink-0 text-text-subtle" />
        )}
      </button>

      {/* Submenu */}
      {hasSubmenu && submenuOpen && (
        <div
          className={cn(
            'absolute left-full top-0 ml-1 min-w-[200px]',
            'bg-background border border-border rounded-lg shadow-lg py-1',
            'animate-in fade-in-0 zoom-in-95'
          )}
          style={{
            zIndex: tokens.zIndex.dropdown + 1,
            boxShadow: tokens.shadow.lg,
          }}
        >
          {item.submenu!.map((subitem) => (
            <DropdownMenuItemComponent
              key={subitem.id}
              item={subitem}
              onClose={onClose}
              isSubmenu
            />
          ))}
        </div>
      )}
    </div>
  );
}
