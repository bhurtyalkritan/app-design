// Pagination Component
import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tokens } from '../tokens';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  maxVisible?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
};

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  showFirstLast = true,
  showPrevNext = true,
  maxVisible = 7,
  size = 'md',
  className,
}: PaginationProps) {
  const getPageNumbers = () => {
    const pages: (number | 'ellipsis')[] = [];
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const leftSide = Math.floor((maxVisible - 3) / 2);
      const rightSide = maxVisible - 3 - leftSide;
      
      pages.push(1);
      
      if (currentPage > leftSide + 2) {
        pages.push('ellipsis');
      }
      
      const start = Math.max(2, currentPage - leftSide);
      const end = Math.min(totalPages - 1, currentPage + rightSide);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (currentPage < totalPages - rightSide - 1) {
        pages.push('ellipsis');
      }
      
      pages.push(totalPages);
    }
    
    return pages;
  };

  const PageButton = ({
    page,
    isActive = false,
    disabled = false,
    onClick,
  }: {
    page: string | number;
    isActive?: boolean;
    disabled?: boolean;
    onClick?: () => void;
  }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'flex items-center justify-center rounded font-medium transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        isActive
          ? 'bg-accent text-white'
          : 'bg-transparent text-text hover:bg-card border border-border',
        sizeClasses[size]
      )}
      style={{
        transition: tokens.transition.base,
        borderRadius: tokens.radius.base,
      }}
    >
      {page}
    </button>
  );

  return (
    <nav aria-label="Pagination" className={cn('flex items-center gap-2', className)}>
      {showFirstLast && (
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          aria-label="First page"
          className={cn(
            'flex items-center justify-center rounded transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            'text-text hover:bg-card border border-border',
            sizeClasses[size]
          )}
        >
          <ChevronsLeft size={size === 'sm' ? 14 : size === 'md' ? 16 : 18} />
        </button>
      )}

      {showPrevNext && (
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className={cn(
            'flex items-center justify-center rounded transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            'text-text hover:bg-card border border-border',
            sizeClasses[size]
          )}
        >
          <ChevronLeft size={size === 'sm' ? 14 : size === 'md' ? 16 : 18} />
        </button>
      )}

      {getPageNumbers().map((page, index) =>
        page === 'ellipsis' ? (
          <span key={`ellipsis-${index}`} className="px-2 text-text-subtle">
            ...
          </span>
        ) : (
          <PageButton
            key={page}
            page={page}
            isActive={page === currentPage}
            onClick={() => onPageChange(page as number)}
          />
        )
      )}

      {showPrevNext && (
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className={cn(
            'flex items-center justify-center rounded transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            'text-text hover:bg-card border border-border',
            sizeClasses[size]
          )}
        >
          <ChevronRight size={size === 'sm' ? 14 : size === 'md' ? 16 : 18} />
        </button>
      )}

      {showFirstLast && (
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          aria-label="Last page"
          className={cn(
            'flex items-center justify-center rounded transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            'text-text hover:bg-card border border-border',
            sizeClasses[size]
          )}
        >
          <ChevronsRight size={size === 'sm' ? 14 : size === 'md' ? 16 : 18} />
        </button>
      )}
    </nav>
  );
}
