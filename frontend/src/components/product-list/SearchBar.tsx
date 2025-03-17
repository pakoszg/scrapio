import {
  MagnifyingGlassIcon,
  XMarkIcon,
  AdjustmentsHorizontalIcon,
} from '@heroicons/react/24/outline';
import Button from '../ui/Button';
import { classNames } from '../../utils/classNames';
import { useProductList } from './ProductListContext';

const SearchBar = () => {
  const {
    searchPlaceholder,
    searchTerm,
    setSearchTerm,
    isSearchFocused,
    setIsSearchFocused,
    showFilters,
    setShowFilters,
    activeFilterCount,
  } = useProductList();

  return (
    <div className='w-full'>
      {/* Search and filter layout - inline on desktop, stacked on mobile */}
      <div className='flex flex-col sm:flex-row gap-3 w-full'>
        {/* Search with visual feedback - full width on mobile */}
        <div
          className={classNames(
            'relative w-full rounded-lg transition-all duration-200',
            isSearchFocused
              ? 'ring-2 ring-purple-700'
              : 'ring-1 ring-gray-400 dark:ring-dark-700/30 shadow-sm'
          )}
        >
          <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3'>
            <MagnifyingGlassIcon
              className='h-5 w-5 text-gray-600 dark:text-dark-500 transition-colors duration-200'
              aria-hidden='true'
            />
          </div>
          <input
            type='text'
            className='block w-full rounded-lg border-0 bg-white dark:bg-dark-850 py-3 pl-10 pr-10 text-dark-900 dark:text-white placeholder:text-gray-600 dark:placeholder:text-dark-500 focus:outline-none transition-colors duration-200'
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            aria-label={searchPlaceholder}
          />
          {searchTerm && (
            <button
              type='button'
              className='absolute inset-y-0 right-0 flex items-center pr-3 text-gray-600 dark:text-dark-500 hover:text-dark-900 dark:hover:text-white transition-colors duration-200'
              onClick={() => setSearchTerm('')}
              aria-label='Clear search'
            >
              <XMarkIcon className='h-5 w-5' />
            </button>
          )}
        </div>

        {/* Filter toggle button with active filter count - full width on mobile, auto width on desktop */}
        <Button
          variant={
            showFilters || activeFilterCount > 0 ? 'gradient' : 'secondary'
          }
          onClick={() => setShowFilters(!showFilters)}
          aria-expanded={showFilters}
          aria-controls='filter-panel'
          icon={<AdjustmentsHorizontalIcon className='h-5 w-5' />}
          className='w-full sm:w-auto shadow-sm'
        >
          <span className='flex-1 sm:flex-none'>Filters</span>
          {activeFilterCount > 0 && (
            <span className='inline-flex items-center justify-center w-5 h-5 text-xs font-medium bg-white text-purple-800 rounded-full ml-2 border border-purple-200'>
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>
    </div>
  );
};

export default SearchBar;
