/**
 * AvatarGroup Component
 * Stacked avatars display
 */

import React from 'react';

export interface AvatarGroupItem {
  src?: string;
  name: string;
  alt?: string;
}

export interface AvatarGroupProps {
  /** Array of avatar items */
  avatars: AvatarGroupItem[];
  /** Maximum number of avatars to show */
  max?: number;
  /** Size of avatars */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Spacing between avatars (negative for overlap) */
  spacing?: number;
  /** Click handler for individual avatar */
  onAvatarClick?: (avatar: AvatarGroupItem, index: number) => void;
  /** Custom className */
  className?: string;
}

const sizeMap = {
  xs: { size: 'w-6 h-6', text: 'text-xs' },
  sm: { size: 'w-8 h-8', text: 'text-sm' },
  md: { size: 'w-10 h-10', text: 'text-base' },
  lg: { size: 'w-12 h-12', text: 'text-lg' },
  xl: { size: 'w-16 h-16', text: 'text-xl' },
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
    '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b',
    '#10b981', '#06b6d4', '#6366f1', '#ef4444',
  ];
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colors[hash % colors.length];
};

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  avatars,
  max = 4,
  size = 'md',
  spacing = -8,
  onAvatarClick,
  className = '',
}) => {
  const visibleAvatars = avatars.slice(0, max);
  const remainingCount = avatars.length - max;
  const { size: sizeClass, text: textClass } = sizeMap[size];

  return (
    <div className={`flex items-center ${className}`}>
      {visibleAvatars.map((avatar, index) => (
        <div
          key={index}
          onClick={() => onAvatarClick?.(avatar, index)}
          className={`${sizeClass} rounded-full border-2 border-white flex items-center justify-center ${
            onAvatarClick ? 'cursor-pointer hover:z-10 hover:scale-110' : ''
          } transition-transform`}
          style={{ marginLeft: index > 0 ? spacing : 0, zIndex: visibleAvatars.length - index }}
          title={avatar.name}
        >
          {avatar.src ? (
            <img
              src={avatar.src}
              alt={avatar.alt || avatar.name}
              className={`${sizeClass} rounded-full object-cover`}
            />
          ) : (
            <div
              className={`${sizeClass} rounded-full flex items-center justify-center ${textClass} font-semibold text-white`}
              style={{ backgroundColor: generateColor(avatar.name) }}
            >
              {getInitials(avatar.name)}
            </div>
          )}
        </div>
      ))}
      
      {remainingCount > 0 && (
        <div
          className={`${sizeClass} rounded-full border-2 border-white bg-gray-200 flex items-center justify-center ${textClass} font-semibold text-gray-600`}
          style={{ marginLeft: spacing }}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
};

export default AvatarGroup;
