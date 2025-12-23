/**
 * Skeleton Component
 * Loading placeholder for content
 */

import React from 'react';

export interface SkeletonProps {
  /** Width of skeleton */
  width?: string | number;
  /** Height of skeleton */
  height?: string | number;
  /** Shape variant */
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  /** Animation type */
  animation?: 'pulse' | 'wave' | 'none';
  /** Number of lines (for text variant) */
  lines?: number;
  /** Custom className */
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width,
  height,
  variant = 'rectangular',
  animation = 'pulse',
  lines = 1,
  className = '',
}) => {
  const getShape = () => {
    switch (variant) {
      case 'circular':
        return 'rounded-full';
      case 'rounded':
        return 'rounded-lg';
      case 'text':
        return 'rounded';
      case 'rectangular':
      default:
        return 'rounded-sm';
    }
  };

  const getAnimation = () => {
    switch (animation) {
      case 'pulse':
        return 'animate-pulse';
      case 'wave':
        return 'animate-wave';
      case 'none':
      default:
        return '';
    }
  };

  const getHeight = () => {
    if (height) return height;
    if (variant === 'text') return '0.875rem';
    if (variant === 'circular') return width || '2.5rem';
    return '1rem';
  };

  const getWidth = () => {
    if (width) return width;
    if (variant === 'circular') return height || '2.5rem';
    return '100%';
  };

  if (variant === 'text' && lines > 1) {
    return (
      <div className={`space-y-2 ${className}`}>
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={`bg-gray-700 ${getShape()} ${getAnimation()}`}
            style={{
              width: index === lines - 1 ? '60%' : '100%',
              height: getHeight(),
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`bg-gray-700 ${getShape()} ${getAnimation()} ${className}`}
      style={{
        width: getWidth(),
        height: getHeight(),
      }}
    />
  );
};

export interface SkeletonGroupProps {
  /** Type of skeleton group */
  type?: 'card' | 'list' | 'profile' | 'form';
  /** Number of items */
  count?: number;
  /** Custom className */
  className?: string;
}

export const SkeletonGroup: React.FC<SkeletonGroupProps> = ({
  type = 'list',
  count = 3,
  className = '',
}) => {
  if (type === 'card') {
    return (
      <div className={`space-y-4 ${className}`}>
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="border border-gray-700 rounded-lg p-4 space-y-3">
            <Skeleton height="12rem" variant="rounded" />
            <Skeleton width="60%" height="1.5rem" />
            <Skeleton variant="text" lines={2} />
            <div className="flex gap-2 pt-2">
              <Skeleton width="5rem" height="2rem" variant="rounded" />
              <Skeleton width="5rem" height="2rem" variant="rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'profile') {
    return (
      <div className={`flex items-start gap-4 ${className}`}>
        <Skeleton width="4rem" height="4rem" variant="circular" />
        <div className="flex-1 space-y-2">
          <Skeleton width="40%" height="1.25rem" />
          <Skeleton variant="text" lines={2} />
        </div>
      </div>
    );
  }

  if (type === 'form') {
    return (
      <div className={`space-y-4 ${className}`}>
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton width="30%" height="1rem" />
            <Skeleton height="2.5rem" variant="rounded" />
          </div>
        ))}
      </div>
    );
  }

  // Default: list
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex items-center gap-3">
          <Skeleton width="2.5rem" height="2.5rem" variant="circular" />
          <div className="flex-1">
            <Skeleton width="80%" height="1rem" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Skeleton;
