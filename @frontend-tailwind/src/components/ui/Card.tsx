import React, { ReactNode } from 'react';
import { classNames } from '../../utils/classNames';

export type CardVariant = 'default' | 'elevated' | 'bordered' | 'flat';

export interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className,
  onClick,
  hoverable = false,
  padding = 'md',
}) => {
  const baseClasses = 'rounded-lg transition-all duration-200';

  const variantClasses = {
    default: 'bg-white dark:bg-dark-800 shadow-sm',
    elevated: 'bg-white dark:bg-dark-800 shadow-md',
    bordered:
      'bg-white dark:bg-dark-800 border border-gray-200/50 dark:border-dark-800/50',
    flat: 'bg-gray-100 dark:bg-dark-900/10',
  };

  const paddingClasses = {
    none: '',
    sm: 'p-2',
    md: 'p-4',
    lg: 'p-6',
  };

  const hoverClasses = hoverable
    ? 'hover:shadow-md dark:hover:shadow-xl dark:hover:shadow-dark-700/40 hover:bg-gray-50 dark:hover:bg-dark-750'
    : '';

  const clickableClasses = onClick ? 'cursor-pointer' : '';

  return (
    <div
      className={classNames(
        baseClasses,
        variantClasses[variant],
        paddingClasses[padding],
        hoverClasses,
        clickableClasses,
        className || ''
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;
