import React, { ReactNode } from 'react';
import { classNames } from '../../utils/classNames';

export type BadgeVariant =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  rounded?: boolean;
  className?: string;
  icon?: ReactNode;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  rounded = false,
  className,
  icon,
}) => {
  const baseClasses =
    'inline-flex items-center font-medium transition-colors duration-200';

  const variantClasses = {
    default: 'bg-gray-200 dark:bg-dark-700 text-dark-700 dark:text-dark-300',
    primary:
      'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400',
    success:
      'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400',
    warning:
      'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400',
    danger: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400',
    info: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400',
  };

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-sm',
    lg: 'px-3 py-1 text-base',
  };

  const roundedClass = rounded ? 'rounded-full' : 'rounded-md';

  return (
    <span
      className={classNames(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        roundedClass,
        className || ''
      )}
    >
      {icon && <span className='mr-1'>{icon}</span>}
      {children}
    </span>
  );
};

export default Badge;
