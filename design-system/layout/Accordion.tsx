/**
 * Accordion Component
 * Expandable content sections
 */

import React, { useState } from 'react';

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  /** Accordion items */
  items: AccordionItem[];
  /** Allow multiple items open */
  allowMultiple?: boolean;
  /** Default open item IDs */
  defaultOpen?: string[];
  /** Controlled open items */
  openItems?: string[];
  /** Open change handler */
  onOpenChange?: (openItems: string[]) => void;
  /** Variant style */
  variant?: 'default' | 'bordered' | 'separated';
  /** Custom className */
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  defaultOpen = [],
  openItems: controlledOpenItems,
  onOpenChange,
  variant = 'default',
  className = '',
}) => {
  const [internalOpen, setInternalOpen] = useState<string[]>(defaultOpen);
  const openItems = controlledOpenItems !== undefined ? controlledOpenItems : internalOpen;

  const setOpenItems = (newOpen: string[]) => {
    if (onOpenChange) {
      onOpenChange(newOpen);
    } else {
      setInternalOpen(newOpen);
    }
  };

  const toggleItem = (id: string) => {
    if (openItems.includes(id)) {
      setOpenItems(openItems.filter((item) => item !== id));
    } else {
      setOpenItems(allowMultiple ? [...openItems, id] : [id]);
    }
  };

  const variantClasses = {
    default: 'border-b border-gray-200',
    bordered: 'border border-gray-200 rounded-lg mb-2',
    separated: 'bg-gray-50 rounded-lg mb-2',
  };

  return (
    <div className={className}>
      {items.map((item) => {
        const isOpen = openItems.includes(item.id);
        return (
          <div key={item.id} className={variantClasses[variant]}>
            <button
              onClick={() => !item.disabled && toggleItem(item.id)}
              disabled={item.disabled}
              className={`w-full flex items-center justify-between px-4 py-3 text-left ${
                item.disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50 cursor-pointer'
              }`}
            >
              <span className="font-medium text-gray-900">{item.title}</span>
              <svg
                className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isOpen && (
              <div className="px-4 pb-4 text-gray-600">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
