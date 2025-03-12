import React from 'react';
import { classNames } from '../../utils/classNames';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  maxPagesToShow?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'simple' | 'minimal';
  className?: string;
  ariaLabels?: {
    previous?: string;
    next?: string;
    first?: string;
    last?: string;
    page?: (page: number) => string;
  };
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  maxPagesToShow = 5,
  size = 'md',
  variant = 'default',
  className,
  ariaLabels = {
    previous: 'Go to previous page',
    next: 'Go to next page',
    first: 'Go to first page',
    last: 'Go to last page',
    page: (page) => `Go to page ${page}`,
  },
}) => {
  if (totalPages <= 1) return null;

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const sizeClasses = {
    sm: {
      button: 'p-1',
      pageNumber: 'px-1.5 py-0.5 text-xs',
      icon: 'h-3 w-3',
    },
    md: {
      button: 'p-1',
      pageNumber: 'px-2 py-0.5 text-sm',
      icon: 'h-4 w-4',
    },
    lg: {
      button: 'p-1.5',
      pageNumber: 'px-3 py-1 text-base',
      icon: 'h-5 w-5',
    },
  };

  const variantClasses = {
    default: {
      container:
        'bg-gray-100/50 dark:bg-dark-900/5 rounded-lg p-1 shadow-sm dark:shadow-lg dark:shadow-dark-700/30',
      active: 'bg-gray-300 dark:bg-dark-800 text-dark-900 dark:text-white',
      inactive:
        'text-dark-700 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-dark-900/40',
      disabled: 'text-gray-400 dark:text-dark-500 cursor-not-allowed',
    },
    simple: {
      container: '',
      active: 'bg-purple-600 text-white',
      inactive:
        'text-dark-700 dark:text-dark-300 hover:text-purple-600 dark:hover:text-purple-400',
      disabled: 'text-gray-400 dark:text-dark-500 cursor-not-allowed',
    },
    minimal: {
      container: '',
      active: 'font-bold text-purple-600 dark:text-purple-400 underline',
      inactive:
        'text-dark-700 dark:text-dark-300 hover:text-purple-600 dark:hover:text-purple-400',
      disabled: 'text-gray-400 dark:text-dark-500 cursor-not-allowed',
    },
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];

    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage + 1 < maxPagesToShow) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    // Always show first page
    if (startPage > 1) {
      pageNumbers.push(
        <button
          key={1}
          onClick={() => goToPage(1)}
          className={classNames(
            'rounded-md transition-colors duration-200',
            sizeClasses[size].pageNumber,
            variantClasses[variant].inactive
          )}
          aria-label={ariaLabels.first}
        >
          1
        </button>
      );

      // Add ellipsis if there's a gap
      if (startPage > 2) {
        pageNumbers.push(
          <span
            key='start-ellipsis'
            className='px-1 text-gray-500 dark:text-dark-400 text-sm transition-colors duration-200'
          >
            ...
          </span>
        );
      }
    }

    // Add page numbers
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(
        <button
          key={i}
          onClick={() => goToPage(i)}
          className={classNames(
            'rounded-md transition-colors duration-200',
            sizeClasses[size].pageNumber,
            currentPage === i
              ? variantClasses[variant].active
              : variantClasses[variant].inactive
          )}
          aria-label={ariaLabels.page ? ariaLabels.page(i) : `Page ${i}`}
          aria-current={currentPage === i ? 'page' : undefined}
        >
          {i}
        </button>
      );
    }

    // Always show last page
    if (endPage < totalPages) {
      // Add ellipsis if there's a gap
      if (endPage < totalPages - 1) {
        pageNumbers.push(
          <span
            key='end-ellipsis'
            className='px-1 text-gray-500 dark:text-dark-400 text-sm transition-colors duration-200'
          >
            ...
          </span>
        );
      }

      pageNumbers.push(
        <button
          key={totalPages}
          onClick={() => goToPage(totalPages)}
          className={classNames(
            'rounded-md transition-colors duration-200',
            sizeClasses[size].pageNumber,
            variantClasses[variant].inactive
          )}
          aria-label={ariaLabels.last}
        >
          {totalPages}
        </button>
      );
    }

    return pageNumbers;
  };

  return (
    <div
      className={classNames(
        'flex items-center space-x-1',
        variantClasses[variant].container,
        className || ''
      )}
    >
      {/* Previous page button */}
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className={classNames(
          'rounded-md transition-colors duration-200',
          sizeClasses[size].button,
          currentPage === 1
            ? variantClasses[variant].disabled
            : variantClasses[variant].inactive
        )}
        aria-label={ariaLabels.previous}
      >
        <ChevronLeftIcon className={sizeClasses[size].icon} />
      </button>

      {/* Page numbers */}
      <div className='flex items-center space-x-1'>{renderPageNumbers()}</div>

      {/* Next page button */}
      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={classNames(
          'rounded-md transition-colors duration-200',
          sizeClasses[size].button,
          currentPage === totalPages
            ? variantClasses[variant].disabled
            : variantClasses[variant].inactive
        )}
        aria-label={ariaLabels.next}
      >
        <ChevronRightIcon className={sizeClasses[size].icon} />
      </button>
    </div>
  );
};

export default Pagination;
