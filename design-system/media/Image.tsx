/**
 * Image Component
 * Enhanced image with loading states
 */

import React, { useState } from 'react';

export interface ImageProps {
  /** Image source URL */
  src: string;
  /** Alt text */
  alt: string;
  /** Width */
  width?: number | string;
  /** Height */
  height?: number | string;
  /** Object fit */
  fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  /** Border radius */
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  /** Fallback image URL */
  fallback?: string;
  /** Show loading placeholder */
  showLoading?: boolean;
  /** Caption text */
  caption?: string;
  /** Aspect ratio */
  aspectRatio?: '1:1' | '4:3' | '16:9' | '21:9' | 'auto';
  /** Lazy loading */
  lazy?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Custom className */
  className?: string;
}

const radiusMap = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  full: 'rounded-full',
};

const fitMap = {
  cover: 'object-cover',
  contain: 'object-contain',
  fill: 'object-fill',
  none: 'object-none',
  'scale-down': 'object-scale-down',
};

const aspectRatioMap = {
  '1:1': 'aspect-square',
  '4:3': 'aspect-[4/3]',
  '16:9': 'aspect-video',
  '21:9': 'aspect-[21/9]',
  auto: '',
};

export const Image: React.FC<ImageProps> = ({
  src,
  alt,
  width,
  height,
  fit = 'cover',
  radius = 'md',
  fallback,
  showLoading = true,
  caption,
  aspectRatio = 'auto',
  lazy = true,
  onClick,
  className = '',
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => setIsLoading(false);
  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  const imageSrc = hasError && fallback ? fallback : src;

  return (
    <figure className={`relative inline-block ${className}`}>
      <div
        className={`relative overflow-hidden ${radiusMap[radius]} ${aspectRatioMap[aspectRatio]}`}
        style={{ width, height }}
      >
        {/* Loading skeleton */}
        {showLoading && isLoading && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse" />
        )}

        {/* Error state */}
        {hasError && !fallback && (
          <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        {/* Image */}
        <img
          src={imageSrc}
          alt={alt}
          loading={lazy ? 'lazy' : 'eager'}
          onLoad={handleLoad}
          onError={handleError}
          onClick={onClick}
          className={`w-full h-full ${fitMap[fit]} ${onClick ? 'cursor-pointer' : ''} ${
            isLoading ? 'opacity-0' : 'opacity-100'
          } transition-opacity duration-300`}
        />
      </div>

      {caption && (
        <figcaption className="mt-2 text-sm text-gray-500 text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

export default Image;
