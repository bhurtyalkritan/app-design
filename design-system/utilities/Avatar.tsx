/**
 * Avatar Component
 * User profile image or initials display
 */

import React from 'react';
import { tokens } from '../tokens';

export interface AvatarProps {
  /** Image source URL */
  src?: string;
  /** Alt text for image */
  alt?: string;
  /** User name for generating initials */
  name?: string;
  /** Size of avatar */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  /** Shape of avatar */
  shape?: 'circle' | 'rounded' | 'square';
  /** Status indicator */
  status?: 'online' | 'offline' | 'away' | 'busy' | 'none';
  /** Custom background color */
  bgColor?: string;
  /** Custom text color */
  textColor?: string;
  /** Click handler */
  onClick?: () => void;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  xs: { size: 'w-6 h-6', text: 'text-xs' },
  sm: { size: 'w-8 h-8', text: 'text-sm' },
  md: { size: 'w-10 h-10', text: 'text-base' },
  lg: { size: 'w-12 h-12', text: 'text-lg' },
  xl: { size: 'w-16 h-16', text: 'text-xl' },
  '2xl': { size: 'w-20 h-20', text: 'text-2xl' },
};

const shapeMap = {
  circle: 'rounded-full',
  rounded: 'rounded-lg',
  square: 'rounded-none',
};

const statusColors = {
  online: 'bg-green-500',
  offline: 'bg-gray-500',
  away: 'bg-yellow-500',
  busy: 'bg-red-500',
  none: '',
};

const getInitials = (name: string): string => {
  const words = name.trim().split(' ');
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
};

const generateColor = (name: string): string => {
  const colors = [
    '#3b82f6', // blue
    '#8b5cf6', // purple
    '#ec4899', // pink
    '#f59e0b', // amber
    '#10b981', // emerald
    '#06b6d4', // cyan
    '#6366f1', // indigo
    '#ef4444', // red
  ];
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colors[hash % colors.length];
};

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = 'Avatar',
  name = '',
  size = 'md',
  shape = 'circle',
  status = 'none',
  bgColor,
  textColor = '#ffffff',
  onClick,
  className = '',
}) => {
  const [imageError, setImageError] = React.useState(false);
  const showInitials = !src || imageError;
  const initials = name ? getInitials(name) : '?';
  const backgroundColor = bgColor || generateColor(name || 'default');

  const { size: sizeClass, text: textClass } = sizeMap[size];
  const shapeClass = shapeMap[shape];
  const statusClass = statusColors[status];

  return (
    <div
      className={`relative inline-flex items-center justify-center ${sizeClass} ${shapeClass} ${
        onClick ? 'cursor-pointer hover:opacity-80' : ''
      } transition-opacity ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {showInitials ? (
        <div
          className={`w-full h-full flex items-center justify-center ${shapeClass} ${textClass} font-semibold select-none`}
          style={{ backgroundColor, color: textColor }}
        >
          {initials}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover ${shapeClass}`}
          onError={() => setImageError(true)}
        />
      )}
      
      {status !== 'none' && (
        <span
          className={`absolute bottom-0 right-0 block ${
            size === 'xs' || size === 'sm' ? 'w-2 h-2' : 'w-3 h-3'
          } ${statusClass} rounded-full ring-2 ring-gray-900`}
        />
      )}
    </div>
  );
};

export default Avatar;
