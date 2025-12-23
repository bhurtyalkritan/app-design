/**
 * HighlightText Component
 * Text with highlights/markers
 */

import React from 'react';

export interface HighlightTextProps {
  /** Text content */
  text: string;
  /** Search term to highlight */
  highlight?: string;
  /** Highlight color */
  color?: 'yellow' | 'green' | 'blue' | 'pink' | 'orange';
  /** Match case sensitive */
  caseSensitive?: boolean;
  /** Highlight all occurrences */
  highlightAll?: boolean;
  /** Custom className */
  className?: string;
}

const colorMap = {
  yellow: 'bg-yellow-200',
  green: 'bg-green-200',
  blue: 'bg-blue-200',
  pink: 'bg-pink-200',
  orange: 'bg-orange-200',
};

export const HighlightText: React.FC<HighlightTextProps> = ({
  text,
  highlight = '',
  color = 'yellow',
  caseSensitive = false,
  highlightAll = true,
  className = '',
}) => {
  if (!highlight.trim()) {
    return <span className={className}>{text}</span>;
  }

  const flags = caseSensitive ? 'g' : 'gi';
  const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, highlightAll ? flags : flags.replace('g', ''));
  
  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        const isHighlighted = caseSensitive
          ? part === highlight
          : part.toLowerCase() === highlight.toLowerCase();
        
        return isHighlighted ? (
          <mark key={index} className={`${colorMap[color]} px-0.5 rounded`}>
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        );
      })}
    </span>
  );
};

export interface MarkProps {
  /** Content to mark */
  children: React.ReactNode;
  /** Mark color */
  color?: 'yellow' | 'green' | 'blue' | 'pink' | 'orange';
  /** Custom className */
  className?: string;
}

export const Mark: React.FC<MarkProps> = ({
  children,
  color = 'yellow',
  className = '',
}) => {
  return (
    <mark className={`${colorMap[color]} px-0.5 rounded ${className}`}>
      {children}
    </mark>
  );
};

export default HighlightText;
