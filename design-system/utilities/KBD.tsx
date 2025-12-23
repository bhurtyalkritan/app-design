/**
 * KBD Component
 * Keyboard shortcut display
 */

import React from 'react';

export interface KBDProps {
  /** Key or key combination */
  children: React.ReactNode;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Visual variant */
  variant?: 'default' | 'outlined' | 'filled';
  /** Custom className */
  className?: string;
}

const sizeMap = {
  sm: 'text-xs px-1.5 py-0.5 min-w-5',
  md: 'text-sm px-2 py-1 min-w-6',
  lg: 'text-base px-3 py-1.5 min-w-8',
};

const variantMap = {
  default: 'bg-gray-100 border border-gray-300 shadow-[0_2px_0_0_rgba(0,0,0,0.1)]',
  outlined: 'bg-transparent border border-gray-400',
  filled: 'bg-gray-700 text-white border border-gray-700',
};

export const KBD: React.FC<KBDProps> = ({
  children,
  size = 'md',
  variant = 'default',
  className = '',
}) => {
  return (
    <kbd
      className={`inline-flex items-center justify-center font-mono font-medium rounded ${sizeMap[size]} ${variantMap[variant]} ${className}`}
    >
      {children}
    </kbd>
  );
};

export interface KeyboardShortcutProps {
  /** Keys in the shortcut */
  keys: string[];
  /** Separator between keys */
  separator?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Visual variant */
  variant?: 'default' | 'outlined' | 'filled';
  /** Custom className */
  className?: string;
}

export const KeyboardShortcut: React.FC<KeyboardShortcutProps> = ({
  keys,
  separator = '+',
  size = 'md',
  variant = 'default',
  className = '',
}) => {
  const separatorClass = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      {keys.map((key, index) => (
        <React.Fragment key={index}>
          <KBD size={size} variant={variant}>{key}</KBD>
          {index < keys.length - 1 && (
            <span className={`text-gray-400 ${separatorClass[size]}`}>{separator}</span>
          )}
        </React.Fragment>
      ))}
    </span>
  );
};

export default KBD;
