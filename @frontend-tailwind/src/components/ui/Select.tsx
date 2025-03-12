import React, { SelectHTMLAttributes, ReactNode } from 'react';
import { classNames } from '../../utils/classNames';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  options: SelectOption[];
  label?: string;
  error?: string;
  hint?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  variant?: 'default' | 'filled' | 'outlined';
  icon?: ReactNode;
}

const Select: React.FC<SelectProps> = ({
  options,
  label,
  error,
  hint,
  size = 'md',
  fullWidth = false,
  variant = 'default',
  className,
  id,
  icon,
  ...props
}) => {
  const selectId = id || `select-${Math.random().toString(36).substring(2, 9)}`;

  const baseClasses =
    'block w-full rounded-lg border-0 text-dark-900 dark:text-white focus:outline-none appearance-none transition-colors duration-200';

  const sizeClasses = {
    sm: 'py-2 text-sm',
    md: 'py-2.5',
    lg: 'py-3 text-lg',
  };

  const variantClasses = {
    default: 'bg-white dark:bg-dark-850',
    filled: 'bg-gray-100 dark:bg-dark-900/30',
    outlined: 'bg-transparent border border-gray-300 dark:border-dark-700',
  };

  const stateClasses = error
    ? 'ring-2 ring-red-500'
    : 'focus:ring-2 focus:ring-purple-600';

  const widthClass = fullWidth ? 'w-full' : '';

  const paddingLeft = icon ? 'pl-10' : 'pl-3';

  return (
    <div className={classNames(widthClass, className || '')}>
      {label && (
        <label
          htmlFor={selectId}
          className='block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1'
        >
          {label}
        </label>
      )}

      <div className='relative'>
        {icon && (
          <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 dark:text-dark-500'>
            {icon}
          </div>
        )}

        <select
          id={selectId}
          className={classNames(
            baseClasses,
            sizeClasses[size],
            variantClasses[variant],
            stateClasses,
            paddingLeft,
            'pr-10'
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <div className='pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-dark-400'>
          <svg
            className='fill-current h-4 w-4'
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 20 20'
          >
            <path d='M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z' />
          </svg>
        </div>
      </div>

      {(error || hint) && (
        <p
          className={classNames(
            'mt-1 text-sm',
            error
              ? 'text-red-600 dark:text-red-400'
              : 'text-dark-600 dark:text-dark-400'
          )}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
};

export default Select;
