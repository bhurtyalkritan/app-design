/**
 * Popover Component
 * Floating content anchored to triggers
 */

import React, { useState, useRef, useEffect } from 'react';

export interface PopoverProps {
  /** Trigger element */
  trigger: React.ReactNode;
  /** Popover content */
  children: React.ReactNode;
  /** Position of popover */
  position?: 'top' | 'bottom' | 'left' | 'right';
  /** Alignment */
  align?: 'start' | 'center' | 'end';
  /** Trigger mode */
  triggerMode?: 'click' | 'hover';
  /** Whether popover is controlled externally */
  isOpen?: boolean;
  /** Controlled open change handler */
  onOpenChange?: (open: boolean) => void;
  /** Offset from trigger */
  offset?: number;
  /** Custom className for popover content */
  className?: string;
}

export const Popover: React.FC<PopoverProps> = ({
  trigger,
  children,
  position = 'bottom',
  align = 'center',
  triggerMode = 'click',
  isOpen: controlledIsOpen,
  onOpenChange,
  offset = 8,
  className = '',
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalOpen;
  const triggerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const setOpen = (open: boolean) => {
    if (onOpenChange) {
      onOpenChange(open);
    } else {
      setInternalOpen(open);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    if (isOpen && triggerMode === 'click') {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, triggerMode]);

  const positionClasses = {
    top: 'bottom-full mb-2',
    bottom: 'top-full mt-2',
    left: 'right-full mr-2',
    right: 'left-full ml-2',
  };

  const alignClasses = {
    start: position === 'top' || position === 'bottom' ? 'left-0' : 'top-0',
    center: position === 'top' || position === 'bottom' ? 'left-1/2 -translate-x-1/2' : 'top-1/2 -translate-y-1/2',
    end: position === 'top' || position === 'bottom' ? 'right-0' : 'bottom-0',
  };

  const handleTriggerClick = () => {
    if (triggerMode === 'click') {
      setOpen(!isOpen);
    }
  };

  const handleMouseEnter = () => {
    if (triggerMode === 'hover') {
      setOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (triggerMode === 'hover') {
      setOpen(false);
    }
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={triggerRef} onClick={handleTriggerClick}>
        {trigger}
      </div>

      {isOpen && (
        <div
          ref={popoverRef}
          className={`absolute z-50 ${positionClasses[position]} ${alignClasses[align]} bg-white rounded-lg shadow-lg border border-gray-200 ${className}`}
          style={{ marginTop: position === 'bottom' ? offset : undefined, marginBottom: position === 'top' ? offset : undefined }}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default Popover;
