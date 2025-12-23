/**
 * Container Component
 * Max-width centered container
 */

import React from 'react';

export interface ContainerProps {
  /** Maximum width size */
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  /** Horizontal padding */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Whether to center content */
  center?: boolean;
  /** Children elements */
  children: React.ReactNode;
  /** Custom className */
  className?: string;
  /** HTML element to render as */
  as?: 'div' | 'section' | 'article' | 'main';
}

const sizeMap = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
  '2xl': 'max-w-screen-2xl',
  full: 'max-w-full',
};

const paddingMap = {
  none: 'px-0',
  sm: 'px-4',
  md: 'px-6',
  lg: 'px-8',
};

export const Container: React.FC<ContainerProps> = ({
  size = 'xl',
  padding = 'md',
  center = true,
  children,
  className = '',
  as: Component = 'div',
}) => {
  return (
    <Component
      className={`w-full ${sizeMap[size]} ${paddingMap[padding]} ${center ? 'mx-auto' : ''} ${className}`}
    >
      {children}
    </Component>
  );
};

export default Container;
