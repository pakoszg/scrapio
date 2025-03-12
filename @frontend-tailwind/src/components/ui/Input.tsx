import React, { InputHTMLAttributes, ReactNode, useState } from 'react';
import { classNames } from '../../utils/classNames';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  variant?: 'default' | 'filled' | 'outlined';
  onClear?: () => void;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  size = 'md',
  fullWidth = false,
  variant = 'default',
  className,
  id,
  onClear,
  onFocus,
  onBlur,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  const baseClasses =
    'block w-full rounded-lg border-0 text-dark-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-dark-500 focus:outline-none transition-colors duration-200';

  const sizeClasses = {
    sm: 'py-2 text-sm',
    md: 'py-3',
    lg: 'py-4 text-lg',
  };

  const variantClasses = {
    default: 'bg-white dark:bg-dark-850',
    filled: 'bg-gray-100 dark:bg-dark-900/30',
    outlined: 'bg-transparent border border-gray-300 dark:border-dark-700',
  };

  const stateClasses = error
    ? 'ring-2 ring-red-500'
    : isFocused
    ? 'ring-2 ring-purple-600'
    : variant === 'default'
    ? 'ring-1 ring-gray-300/50 dark:ring-dark-700/30'
    : '';

  const widthClass = fullWidth ? 'w-full' : '';

  const paddingLeft = leftIcon ? 'pl-10' : 'pl-3';
  const paddingRight = rightIcon || onClear ? 'pr-10' : 'pr-3';

  return (
    <div className={classNames(widthClass, className || '')}>
      {label && (
        <label
          htmlFor={inputId}
          className='block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1'
        >
          {label}
        </label>
      )}

      <div className='relative'>
        {leftIcon && (
          <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 dark:text-dark-500'>
            {leftIcon}
          </div>
        )}

        <input
          id={inputId}
          className={classNames(
            baseClasses,
            sizeClasses[size],
            variantClasses[variant],
            stateClasses,
            paddingLeft,
            paddingRight
          )}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />

        {rightIcon && (
          <div className='absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 dark:text-dark-500'>
            {rightIcon}
          </div>
        )}

        {onClear && props.value && (
          <button
            type='button'
            className='absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 dark:text-dark-500 hover:text-dark-900 dark:hover:text-white transition-colors duration-200'
            onClick={onClear}
            aria-label='Clear input'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-5 w-5'
              viewBox='0 0 20 20'
              fill='currentColor'
            >
              <path
                fillRule='evenodd'
                d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z'
                clipRule='evenodd'
              />
            </svg>
          </button>
        )}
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

export default Input;
