/**
 * Snackbar Component
 * Action-enabled notifications
 */

import React, { useEffect } from 'react';

export interface SnackbarProps {
  /** Whether the snackbar is visible */
  isOpen: boolean;
  /** Close handler */
  onClose: () => void;
  /** Message to display */
  message: string;
  /** Action button label */
  actionLabel?: string;
  /** Action button handler */
  onAction?: () => void;
  /** Auto-hide duration in ms (0 to disable) */
  duration?: number;
  /** Position on screen */
  position?: 'top' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  /** Custom className */
  className?: string;
}

const positionClasses = {
  top: 'top-4 left-1/2 -translate-x-1/2',
  bottom: 'bottom-4 left-1/2 -translate-x-1/2',
  'top-left': 'top-4 left-4',
  'top-right': 'top-4 right-4',
  'bottom-left': 'bottom-4 left-4',
  'bottom-right': 'bottom-4 right-4',
};

export const Snackbar: React.FC<SnackbarProps> = ({
  isOpen,
  onClose,
  message,
  actionLabel,
  onAction,
  duration = 5000,
  position = 'bottom',
  className = '',
}) => {
  useEffect(() => {
    if (isOpen && duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={`fixed z-50 ${positionClasses[position]} flex items-center gap-4 px-4 py-3 bg-gray-900 text-white rounded-lg shadow-lg ${className}`}
      role="alert"
    >
      <span className="text-sm">{message}</span>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
        >
          {actionLabel}
        </button>
      )}
      <button
        onClick={onClose}
        className="ml-2 text-gray-400 hover:text-white transition-colors"
        aria-label="Close"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default Snackbar;
