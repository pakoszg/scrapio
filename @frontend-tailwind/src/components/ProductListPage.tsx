import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dummyProducts } from '../data/dummyData';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  AdjustmentsHorizontalIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';

interface ProductListPageProps {
  title: string;
  description: string;
  category?: 'MacBook Pro' | 'MacBook Air';
  searchPlaceholder?: string;
}

const ProductListPage = ({
  title,
  description,
  category,
  searchPlaceholder = 'Search MacBooks...',
}: ProductListPageProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [processorFilter, setProcessorFilter] = useState('all');
  const [ramFilter, setRamFilter] = useState('all');
  const [storageFilter, setStorageFilter] = useState('all');
  const [screenSizeFilter, setScreenSizeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Get unique values for filters
  const [processors, setProcessors] = useState<string[]>([]);
  const [ramOptions, setRamOptions] = useState<string[]>([]);
  const [storageOptions, setStorageOptions] = useState<string[]>([]);
  const [screenSizes, setScreenSizes] = useState<string[]>([]);

  // Filter products by category if specified
  const filteredByCategory = category
    ? dummyProducts.filter((product) => product.category === category)
    : dummyProducts;

  useEffect(() => {
    // Extract unique values for filters from the category-filtered products
    setProcessors([
      'all',
      ...new Set(filteredByCategory.map((product) => product.specs.processor)),
    ]);
    setRamOptions([
      'all',
      ...new Set(filteredByCategory.map((product) => product.specs.ram)),
    ]);
    setStorageOptions([
      'all',
      ...new Set(filteredByCategory.map((product) => product.specs.storage)),
    ]);
    setScreenSizes([
      'all',
      ...new Set(filteredByCategory.map((product) => product.specs.screenSize)),
    ]);
  }, [category]);

  // Count active filters
  const activeFilterCount = [
    categoryFilter !== 'all' && !category,
    processorFilter !== 'all',
    ramFilter !== 'all',
    storageFilter !== 'all',
    screenSizeFilter !== 'all',
    statusFilter !== 'all',
  ].filter(Boolean).length;

  const filteredProducts = filteredByCategory.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === 'all' || product.category === categoryFilter;

    const matchesProcessor =
      processorFilter === 'all' || product.specs.processor === processorFilter;

    const matchesRam = ramFilter === 'all' || product.specs.ram === ramFilter;

    const matchesStorage =
      storageFilter === 'all' || product.specs.storage === storageFilter;

    const matchesScreenSize =
      screenSizeFilter === 'all' ||
      product.specs.screenSize === screenSizeFilter;

    const matchesStatus =
      statusFilter === 'all' || product.status === statusFilter;

    return (
      matchesSearch &&
      (category || matchesCategory) && // Only apply category filter if no category prop is provided
      matchesProcessor &&
      matchesRam &&
      matchesStorage &&
      matchesScreenSize &&
      matchesStatus
    );
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchTerm,
    categoryFilter,
    processorFilter,
    ramFilter,
    storageFilter,
    screenSizeFilter,
    statusFilter,
  ]);

  const clearFilters = () => {
    setSearchTerm('');
    if (!category) setCategoryFilter('all');
    setProcessorFilter('all');
    setRamFilter('all');
    setStorageFilter('all');
    setScreenSizeFilter('all');
    setStatusFilter('all');
  };

  // Pagination controls
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Scroll to top of product list
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;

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
          className='px-2 py-0.5 text-sm rounded-md text-dark-700 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-dark-900/40 transition-colors duration-200'
          aria-label='Go to first page'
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
          className={`px-2 py-0.5 text-sm rounded-md transition-colors duration-200 ${
            currentPage === i
              ? 'bg-gray-300 dark:bg-dark-800 text-dark-900 dark:text-white'
              : 'text-dark-700 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-dark-900/40'
          }`}
          aria-label={`Go to page ${i}`}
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
          className='px-2 py-0.5 text-sm rounded-md text-dark-700 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-dark-900/40 transition-colors duration-200'
          aria-label='Go to last page'
        >
          {totalPages}
        </button>
      );
    }

    return pageNumbers;
  };

  // Pagination component to reuse at top and bottom
  const PaginationControls = () => {
    if (totalPages <= 1) return null;

    return (
      <div className='flex items-center space-x-1'>
        {/* Previous page button */}
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className={`p-1 rounded-md transition-colors duration-200 ${
            currentPage === 1
              ? 'text-gray-400 dark:text-dark-500 cursor-not-allowed'
              : 'text-dark-700 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-dark-900/40'
          }`}
          aria-label='Go to previous page'
        >
          <ChevronLeftIcon className='h-4 w-4' />
        </button>

        {/* Page numbers */}
        <div className='flex items-center space-x-1'>{renderPageNumbers()}</div>

        {/* Next page button */}
        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`p-1 rounded-md transition-colors duration-200 ${
            currentPage === totalPages
              ? 'text-gray-400 dark:text-dark-500 cursor-not-allowed'
              : 'text-dark-700 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-dark-900/40'
          }`}
          aria-label='Go to next page'
        >
          <ChevronRightIcon className='h-4 w-4' />
        </button>
      </div>
    );
  };

  // Custom select component for better accessibility and consistency
  const FilterSelect = ({
    label,
    value,
    onChange,
    options,
  }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
  }) => (
    <div className='flex flex-col space-y-1'>
      <label
        className='text-xs text-gray-600 dark:text-dark-400 font-medium transition-colors duration-200'
        htmlFor={`filter-${label}`}
      >
        {label}
      </label>
      <select
        id={`filter-${label}`}
        className='block w-full rounded-lg border-0 bg-white dark:bg-dark-850 py-2.5 px-3 text-dark-900 dark:text-white focus:ring-2 focus:ring-purple-600 focus:outline-none transition-all duration-200'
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

  return (
    <div className='bg-gray-50 dark:bg-transparent p-6 rounded-xl transition-colors duration-200'>
      {/* Page Header with improved visual hierarchy */}
      <div className='mb-6'>
        <h1 className='text-3xl font-bold text-dark-900 dark:text-white mb-1 transition-colors duration-200'>
          {title}
        </h1>
        <p className='text-dark-700 dark:text-dark-400 text-lg transition-colors duration-200'>
          {description}
        </p>
      </div>

      {/* Search and Filter Controls with improved clarity and feedback */}
      <div className='mb-6 bg-white dark:bg-dark-800 backdrop-blur-sm rounded-xl p-4 shadow-md border border-gray-200/30 dark:border-dark-800/30 transition-colors duration-200'>
        <div className='flex flex-col md:flex-row gap-3 items-start md:items-center mb-4'>
          {/* Search with visual feedback */}
          <div
            className={`relative flex-grow rounded-lg transition-all duration-200 ${
              isSearchFocused
                ? 'ring-2 ring-purple-600'
                : 'ring-1 ring-gray-300/50 dark:ring-dark-700/30'
            }`}
          >
            <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3'>
              <MagnifyingGlassIcon
                className='h-5 w-5 text-gray-500 dark:text-dark-500 transition-colors duration-200'
                aria-hidden='true'
              />
            </div>
            <input
              type='text'
              className='block w-full rounded-lg border-0 bg-white dark:bg-dark-850 py-3 pl-10 pr-10 text-dark-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-dark-500 focus:outline-none transition-colors duration-200'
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
                className='absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 dark:text-dark-500 hover:text-dark-900 dark:hover:text-white transition-colors duration-200'
                onClick={() => setSearchTerm('')}
                aria-label='Clear search'
              >
                <XMarkIcon className='h-5 w-5' />
              </button>
            )}
          </div>

          {/* Filter toggle button with active filter count */}
          <button
            type='button'
            className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 ${
              showFilters || activeFilterCount > 0
                ? 'bg-gradient-to-r from-purple-600 to-orange-500 text-white'
                : 'bg-gray-200 dark:bg-dark-850 text-dark-700 dark:text-dark-400 hover:bg-gray-300 dark:hover:bg-dark-800'
            }`}
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
            aria-controls='filter-panel'
          >
            <AdjustmentsHorizontalIcon className='h-5 w-5' />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className='inline-flex items-center justify-center w-5 h-5 text-xs font-medium bg-white text-purple-700 rounded-full'>
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Collapsible filter panel */}
        <div
          id='filter-panel'
          className={`grid gap-4 transition-all duration-300 overflow-hidden ${
            showFilters
              ? 'grid-rows-[1fr] opacity-100 max-h-96'
              : 'grid-rows-[0fr] opacity-0 max-h-0'
          }`}
        >
          <div className='min-h-0'>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
              {/* Category filter - only show if no category is specified */}
              {!category && (
                <FilterSelect
                  label='Category'
                  value={categoryFilter}
                  onChange={setCategoryFilter}
                  options={[
                    { value: 'all', label: 'All Categories' },
                    { value: 'MacBook Pro', label: 'MacBook Pro' },
                    { value: 'MacBook Air', label: 'MacBook Air' },
                  ]}
                />
              )}

              {/* Processor filter */}
              <FilterSelect
                label='Processor'
                value={processorFilter}
                onChange={setProcessorFilter}
                options={processors.map((processor) => ({
                  value: processor,
                  label: processor === 'all' ? 'All Processors' : processor,
                }))}
              />

              {/* RAM filter */}
              <FilterSelect
                label='RAM'
                value={ramFilter}
                onChange={setRamFilter}
                options={ramOptions.map((ram) => ({
                  value: ram,
                  label: ram === 'all' ? 'All RAM' : ram,
                }))}
              />

              {/* Storage filter */}
              <FilterSelect
                label='Storage'
                value={storageFilter}
                onChange={setStorageFilter}
                options={storageOptions.map((storage) => ({
                  value: storage,
                  label: storage === 'all' ? 'All Storage' : storage,
                }))}
              />

              {/* Screen size filter */}
              <FilterSelect
                label='Screen Size'
                value={screenSizeFilter}
                onChange={setScreenSizeFilter}
                options={screenSizes.map((size) => ({
                  value: size,
                  label: size === 'all' ? 'All Screen Sizes' : size,
                }))}
              />

              {/* Status filter */}
              <FilterSelect
                label='Status'
                value={statusFilter}
                onChange={setStatusFilter}
                options={[
                  { value: 'all', label: 'All Status' },
                  { value: 'active', label: 'Active' },
                  { value: 'inactive', label: 'Inactive' },
                ]}
              />

              {/* Items per page filter */}
              <FilterSelect
                label='Items per page'
                value={itemsPerPage.toString()}
                onChange={(value) => setItemsPerPage(Number(value))}
                options={[
                  { value: '5', label: '5 items' },
                  { value: '10', label: '10 items' },
                  { value: '15', label: '15 items' },
                  { value: '20', label: '20 items' },
                ]}
              />
            </div>

            {/* Clear filters button */}
            <div className='mt-4 flex justify-end'>
              <button
                type='button'
                className='px-4 py-2 text-sm font-medium text-dark-900 dark:text-white bg-gray-200 dark:bg-dark-850 rounded-lg hover:bg-gray-300 dark:hover:bg-dark-800 transition-colors duration-200'
                onClick={clearFilters}
                aria-label='Clear all filters'
              >
                Clear All Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results summary and top pagination */}
      <div className='mb-4 flex flex-col sm:flex-row justify-between items-center'>
        <p className='text-dark-700 dark:text-dark-400 mb-3 sm:mb-0 transition-colors duration-200'>
          Showing{' '}
          <span className='font-medium text-dark-900 dark:text-white transition-colors duration-200'>
            {indexOfFirstItem + 1}-
            {Math.min(indexOfLastItem, filteredProducts.length)}
          </span>{' '}
          of{' '}
          <span className='font-medium text-dark-900 dark:text-white transition-colors duration-200'>
            {filteredProducts.length}
          </span>{' '}
          {filteredProducts.length === 1 ? 'result' : 'results'}
          {activeFilterCount > 0 && (
            <button
              type='button'
              className='ml-3 text-sm text-orange-500 hover:text-orange-400 transition-colors duration-200'
              onClick={clearFilters}
            >
              Clear filters
            </button>
          )}
        </p>

        {/* Top pagination */}
        <div className='bg-gray-100/50 dark:bg-dark-900/5 rounded-lg p-1 transition-colors duration-200'>
          <PaginationControls />
        </div>
      </div>

      {/* Product List with improved visual hierarchy and accessibility */}
      {filteredProducts.length > 0 ? (
        <div className='space-y-4'>
          {currentItems.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className='block w-full bg-white dark:bg-dark-800 backdrop-blur-sm border border-gray-200/50 dark:border-dark-800/50 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:bg-gray-50 dark:hover:bg-dark-750 focus:outline-none focus:ring-2 focus:ring-purple-600'
              aria-label={`View details for ${product.title}`}
            >
              <div className='flex items-start p-4'>
                <div className='w-24 h-24 flex-shrink-0 rounded-md overflow-hidden mr-4 bg-gray-100 dark:bg-dark-900/50 flex items-center justify-center transition-colors duration-200'>
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className='w-full h-full object-contain'
                    loading='lazy'
                  />
                </div>

                <div className='flex-grow min-w-0'>
                  <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2'>
                    <div>
                      <h3 className='text-base font-semibold text-dark-900 dark:text-white truncate pr-2 mb-1 transition-colors duration-200'>
                        {product.title}
                      </h3>
                      {!category && (
                        <span className='text-xs text-purple-600 dark:text-purple-400 font-medium transition-colors duration-200'>
                          {product.category}
                        </span>
                      )}
                    </div>
                    <div className='flex items-center gap-2 flex-shrink-0 mt-1 sm:mt-0'>
                      <span className='text-lg text-orange-500 font-semibold'>
                        ${product.price}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full flex-shrink-0 transition-colors duration-200 ${
                          product.status === 'active'
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                            : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                        }`}
                      >
                        {product.status}
                      </span>
                    </div>
                  </div>
                  <p className='text-dark-700 dark:text-dark-400 text-sm line-clamp-2 mb-3 transition-colors duration-200'>
                    {product.description}
                  </p>
                  <div className='flex flex-wrap gap-2 text-xs'>
                    <span className='bg-gray-100 dark:bg-dark-900/30 text-dark-700 dark:text-dark-300 px-2 py-1 rounded-md transition-colors duration-200'>
                      {product.specs.processor}
                    </span>
                    <span className='bg-gray-100 dark:bg-dark-900/30 text-dark-700 dark:text-dark-300 px-2 py-1 rounded-md transition-colors duration-200'>
                      {product.specs.ram}
                    </span>
                    <span className='bg-gray-100 dark:bg-dark-900/30 text-dark-700 dark:text-dark-300 px-2 py-1 rounded-md transition-colors duration-200'>
                      {product.specs.storage}
                    </span>
                    <span className='bg-gray-100 dark:bg-dark-900/30 text-dark-700 dark:text-dark-300 px-2 py-1 rounded-md transition-colors duration-200'>
                      {product.specs.screenSize}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}

          {/* Bottom pagination - right aligned */}
          <div className='flex justify-end mt-8'>
            <div className='bg-gray-100/50 dark:bg-dark-900/5 rounded-lg p-1 transition-colors duration-200'>
              <PaginationControls />
            </div>
          </div>
        </div>
      ) : (
        <div className='text-center py-12 bg-gray-100 dark:bg-dark-900/10 backdrop-blur-sm border border-gray-200/30 dark:border-dark-800/30 rounded-lg transition-colors duration-200'>
          <p className='text-dark-700 dark:text-dark-400 text-lg mb-2 transition-colors duration-200'>
            No {category || 'MacBooks'} found matching your filters
          </p>
          <p className='text-dark-600 dark:text-dark-500 mb-6 max-w-md mx-auto transition-colors duration-200'>
            Try adjusting your search or filter criteria to find what you're
            looking for.
          </p>
          <button
            className='px-6 py-3 bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600 text-white font-medium rounded-lg transition-colors'
            onClick={clearFilters}
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductListPage;
