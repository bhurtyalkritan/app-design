/**
 * Blockquote Component
 * Styled blockquotes
 */

import React from 'react';

export interface BlockquoteProps {
  /** Quote content */
  children: React.ReactNode;
  /** Author/source */
  cite?: string;
  /** Author role/title */
  citeTitle?: string;
  /** Author avatar */
  avatar?: string;
  /** Variant style */
  variant?: 'default' | 'bordered' | 'filled' | 'modern';
  /** Border/accent color */
  color?: 'gray' | 'blue' | 'green' | 'yellow' | 'red' | 'purple';
  /** Size */
  size?: 'sm' | 'md' | 'lg';
  /** Custom className */
  className?: string;
}

const colorMap = {
  gray: { border: 'border-gray-400', bg: 'bg-gray-50', text: 'text-gray-600' },
  blue: { border: 'border-blue-400', bg: 'bg-blue-50', text: 'text-blue-600' },
  green: { border: 'border-green-400', bg: 'bg-green-50', text: 'text-green-600' },
  yellow: { border: 'border-yellow-400', bg: 'bg-yellow-50', text: 'text-yellow-600' },
  red: { border: 'border-red-400', bg: 'bg-red-50', text: 'text-red-600' },
  purple: { border: 'border-purple-400', bg: 'bg-purple-50', text: 'text-purple-600' },
};

const sizeMap = {
  sm: { text: 'text-sm', padding: 'p-3', quote: 'text-2xl' },
  md: { text: 'text-base', padding: 'p-4', quote: 'text-3xl' },
  lg: { text: 'text-lg', padding: 'p-6', quote: 'text-4xl' },
};

export const Blockquote: React.FC<BlockquoteProps> = ({
  children,
  cite,
  citeTitle,
  avatar,
  variant = 'default',
  color = 'gray',
  size = 'md',
  className = '',
}) => {
  const { border, bg, text: textColor } = colorMap[color];
  const { text, padding, quote } = sizeMap[size];

  const getVariantClass = () => {
    switch (variant) {
      case 'bordered':
        return `border-l-4 ${border} pl-4`;
      case 'filled':
        return `${bg} ${padding} rounded-lg`;
      case 'modern':
        return `relative ${padding} pl-12`;
      default:
        return `border-l-4 ${border} ${padding} ${bg}`;
    }
  };

  return (
    <blockquote className={`${getVariantClass()} ${className}`}>
      {variant === 'modern' && (
        <span className={`absolute left-0 top-0 ${quote} ${textColor} opacity-50 font-serif leading-none`}>
          "
        </span>
      )}
      <p className={`${text} text-gray-700 italic`}>{children}</p>
      {cite && (
        <footer className="mt-3 flex items-center gap-3">
          {avatar && (
            <img src={avatar} alt={cite} className="w-10 h-10 rounded-full object-cover" />
          )}
          <div>
            <cite className="not-italic font-medium text-gray-900">{cite}</cite>
            {citeTitle && (
              <p className="text-sm text-gray-500">{citeTitle}</p>
            )}
          </div>
        </footer>
      )}
    </blockquote>
  );
};

export default Blockquote;
