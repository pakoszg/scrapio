import React from 'react';
import { classNames } from '../../utils/classNames';

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
  className?: string;
  id?: string;
}

const FilterSelect: React.FC<FilterSelectProps> = ({
  label,
  value,
  onChange,
  options,
  className,
  id,
}) => {
  const selectId = id || `filter-${label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div className={classNames('flex flex-col space-y-1', className || '')}>
      <label
        className='text-xs text-gray-700 dark:text-dark-400 font-medium transition-colors duration-200'
        htmlFor={selectId}
      >
        {label}
      </label>
      <select
        id={selectId}
        className='block w-full rounded-lg border border-gray-300 dark:border-transparent bg-white dark:bg-dark-850 py-2.5 px-3 text-dark-900 dark:text-white focus:ring-2 focus:ring-purple-600 focus:outline-none shadow-sm dark:shadow-none transition-all duration-200'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={`Filter by ${label}`}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterSelect;
