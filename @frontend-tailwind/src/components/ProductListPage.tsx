import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dummyProducts } from '../data/dummyData';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  AdjustmentsHorizontalIcon,
} from '@heroicons/react/24/outline';
import FilterSelect from './ui/FilterSelect';
import Pagination from './ui/Pagination';
import Button from './ui/Button';
import { classNames } from '../utils/classNames';
import { calculateValueScore, getValueLabel } from '../utils/productUtils';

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
  searchPlaceholder = 'Search products...',
}: ProductListPageProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [processorFilter, setProcessorFilter] = useState('all');
  const [ramFilter, setRamFilter] = useState('all');
  const [storageFilter, setStorageFilter] = useState('all');
  const [screenSizeFilter, setScreenSizeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [scoreFilter, setScoreFilter] = useState('all');
  const [valueFilter, setValueFilter] = useState('all');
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
    scoreFilter !== 'all',
    valueFilter !== 'all',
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

    const matchesScore =
      scoreFilter === 'all' || product.score >= Number(scoreFilter);

    const productValueScore = calculateValueScore(product.score, product.price);
    const matchesValue =
      valueFilter === 'all' || productValueScore >= Number(valueFilter);

    return (
      matchesSearch &&
      (category || matchesCategory) && // Only apply category filter if no category prop is provided
      matchesProcessor &&
      matchesRam &&
      matchesStorage &&
      matchesScreenSize &&
      matchesStatus &&
      matchesScore &&
      matchesValue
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
    scoreFilter,
    valueFilter,
  ]);

  const clearFilters = () => {
    setSearchTerm('');
    if (!category) setCategoryFilter('all');
    setProcessorFilter('all');
    setRamFilter('all');
    setStorageFilter('all');
    setScreenSizeFilter('all');
    setStatusFilter('all');
    setScoreFilter('all');
    setValueFilter('all');
  };

  // Pagination handler
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Scroll to top of product list
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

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
      <div className='mb-6 bg-white dark:bg-dark-800 backdrop-blur-sm rounded-xl p-4 shadow-md dark:shadow-none border border-gray-200/30 dark:border-dark-800/30 transition-colors duration-200'>
        <div className='flex flex-col md:flex-row gap-3 items-start md:items-center mb-4'>
          {/* Search with visual feedback */}
          <div
            className={classNames(
              'relative flex-grow rounded-lg transition-all duration-200',
              isSearchFocused
                ? 'ring-2 ring-purple-600'
                : 'ring-1 ring-gray-300/50 dark:ring-dark-700/30'
            )}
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
          <Button
            variant={
              showFilters || activeFilterCount > 0 ? 'gradient' : 'secondary'
            }
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
            aria-controls='filter-panel'
            icon={<AdjustmentsHorizontalIcon className='h-5 w-5' />}
            className='dark:shadow-none'
          >
            Filters
            {activeFilterCount > 0 && (
              <span className='inline-flex items-center justify-center w-5 h-5 text-xs font-medium bg-white text-purple-700 rounded-full ml-2'>
                {activeFilterCount}
              </span>
            )}
          </Button>
        </div>

        {/* Collapsible filter panel */}
        <div
          id='filter-panel'
          className={classNames(
            'grid gap-4 transition-all duration-300 overflow-hidden',
            showFilters
              ? 'grid-rows-[1fr] opacity-100 max-h-96'
              : 'grid-rows-[0fr] opacity-0 max-h-0'
          )}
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

              {/* Quality score filter */}
              <FilterSelect
                label='Minimum Quality'
                value={scoreFilter}
                onChange={setScoreFilter}
                options={[
                  { value: 'all', label: 'Any Quality' },
                  { value: '9', label: '9+ (Excellent)' },
                  { value: '8', label: '8+ (Very Good)' },
                  { value: '7', label: '7+ (Good)' },
                  { value: '6', label: '6+ (Average)' },
                ]}
              />

              {/* Value score filter */}
              <FilterSelect
                label='Minimum Value'
                value={valueFilter}
                onChange={setValueFilter}
                options={[
                  { value: 'all', label: 'Any Value' },
                  { value: '7', label: '7+ (Excellent Value)' },
                  { value: '5', label: '5+ (Good Value)' },
                  { value: '3', label: '3+ (Fair Value)' },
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
              <Button
                variant='secondary'
                size='sm'
                onClick={clearFilters}
                aria-label='Clear all filters'
                className='dark:shadow-none'
              >
                Clear All Filters
              </Button>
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
        <div className='bg-gray-100/50 dark:bg-dark-900/5 rounded-lg p-1 shadow-sm dark:shadow-none transition-colors duration-200'>
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              maxPagesToShow={5}
              size='sm'
              variant='default'
            />
          )}
        </div>
      </div>

      {/* Product List with improved visual hierarchy and accessibility */}
      {filteredProducts.length > 0 ? (
        <div className='space-y-4'>
          {currentItems.map((product) => {
            // Calculate value score for each product
            const valueScore = calculateValueScore(
              product.score,
              product.price
            );
            const valueLabel = getValueLabel(valueScore);

            return (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className='block w-full bg-white dark:bg-dark-800 backdrop-blur-sm border border-gray-200/50 dark:border-dark-800/50 rounded-lg shadow-sm hover:shadow-md dark:shadow-none dark:hover:shadow-none transition-all duration-300 hover:bg-gray-50 dark:hover:bg-dark-750 focus:outline-none focus:ring-2 focus:ring-purple-600'
                aria-label={`View details for ${product.title}`}
              >
                {/* Mobile layout - reordered for better visibility */}
                <div className='block sm:hidden p-4'>
                  <div className='flex items-center gap-2 mb-2'>
                    <h3 className='text-base font-semibold text-dark-900 dark:text-white transition-colors duration-200'>
                      {product.title}
                    </h3>
                    <span
                      className={classNames(
                        'text-xs px-2 py-0.5 rounded-full flex-shrink-0 transition-colors duration-200',
                        product.status === 'active'
                          ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                          : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                      )}
                    >
                      {product.status}
                    </span>
                  </div>

                  {!category && (
                    <span className='text-xs text-purple-600 dark:text-purple-400 font-medium transition-colors duration-200 block mb-2'>
                      {product.category}
                    </span>
                  )}

                  <div className='flex items-center justify-between mb-3'>
                    <span className='text-lg text-orange-600 dark:text-orange-500 font-semibold'>
                      ${product.price}
                    </span>

                    <div className='flex items-center gap-2'>
                      {/* Quality score */}
                      <div
                        className={`h-7 w-7 rounded-full flex items-center justify-center font-bold text-xs ${
                          product.score >= 9
                            ? 'bg-gradient-to-br from-green-500 to-green-700 text-white'
                            : product.score >= 8
                            ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
                            : product.score >= 7
                            ? 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-white'
                            : 'bg-gradient-to-br from-red-500 to-red-700 text-white'
                        }`}
                        aria-label={`Quality score: ${product.score} out of 10`}
                        title='Quality Score: Based on comparison to latest MacBook models'
                      >
                        {product.score}
                      </div>

                      {/* Value score */}
                      <div
                        className={`h-7 w-7 rounded-md flex items-center justify-center font-bold text-xs border-2 ${
                          valueScore >= 7
                            ? 'border-green-500 text-green-700 dark:text-green-500 bg-green-50 dark:bg-green-900/10'
                            : valueScore >= 5
                            ? 'border-blue-500 text-blue-700 dark:text-blue-500 bg-blue-50 dark:bg-blue-900/10'
                            : valueScore >= 3
                            ? 'border-yellow-500 text-yellow-700 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-900/10'
                            : 'border-red-500 text-red-700 dark:text-red-500 bg-red-50 dark:bg-red-900/10'
                        }`}
                        aria-label={`Value score: ${valueScore} out of 10`}
                        title={`Value Score: ${valueLabel}`}
                      >
                        {valueScore}
                      </div>
                    </div>
                  </div>

                  <div className='flex mb-3'>
                    <div className='w-24 h-24 flex-shrink-0 rounded-md overflow-hidden mr-4 bg-gray-100 dark:bg-dark-900/50 flex items-center justify-center transition-colors duration-200'>
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        className='w-full h-full object-contain'
                        loading='lazy'
                      />
                    </div>

                    <p className='text-dark-700 dark:text-dark-400 text-sm line-clamp-4 transition-colors duration-200'>
                      {product.description}
                    </p>
                  </div>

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
                  </div>
                </div>

                {/* Desktop layout - unchanged */}
                <div className='hidden sm:flex items-start p-4'>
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
                        <div className='flex items-center gap-2'>
                          <h3 className='text-base font-semibold text-dark-900 dark:text-white truncate pr-2 mb-1 transition-colors duration-200'>
                            {product.title}
                          </h3>
                          <span
                            className={classNames(
                              'text-xs px-2 py-0.5 rounded-full flex-shrink-0 transition-colors duration-200',
                              product.status === 'active'
                                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                            )}
                          >
                            {product.status}
                          </span>
                        </div>
                        {!category && (
                          <span className='text-xs text-purple-600 dark:text-purple-400 font-medium transition-colors duration-200'>
                            {product.category}
                          </span>
                        )}
                      </div>

                      <div className='flex flex-wrap items-center gap-2 flex-shrink-0 mt-1 sm:mt-0'>
                        {/* Price */}
                        <span className='text-lg text-orange-600 dark:text-orange-500 font-semibold mr-1'>
                          ${product.price}
                        </span>

                        {/* Score indicators */}
                        <div className='flex items-center gap-2 border-l border-gray-200 dark:border-dark-700 pl-2 ml-1'>
                          {/* Quality score */}
                          <div className='flex items-center'>
                            <div
                              className={`h-7 w-7 rounded-full flex items-center justify-center font-bold text-xs ${
                                product.score >= 9
                                  ? 'bg-gradient-to-br from-green-500 to-green-700 text-white'
                                  : product.score >= 8
                                  ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
                                  : product.score >= 7
                                  ? 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-white'
                                  : 'bg-gradient-to-br from-red-500 to-red-700 text-white'
                              }`}
                              aria-label={`Quality score: ${product.score} out of 10`}
                              title='Quality Score: Based on comparison to latest MacBook models'
                            >
                              {product.score}
                            </div>
                            <span className='ml-1 text-xs font-medium text-dark-500 dark:text-dark-400 hidden xs:inline'>
                              Quality
                            </span>
                          </div>

                          {/* Value score */}
                          <div className='flex items-center'>
                            <div
                              className={`h-7 w-7 rounded-md flex items-center justify-center font-bold text-xs border-2 ${
                                valueScore >= 7
                                  ? 'border-green-500 text-green-700 dark:text-green-500 bg-green-50 dark:bg-green-900/10'
                                  : valueScore >= 5
                                  ? 'border-blue-500 text-blue-700 dark:text-blue-500 bg-blue-50 dark:bg-blue-900/10'
                                  : valueScore >= 3
                                  ? 'border-yellow-500 text-yellow-700 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-900/10'
                                  : 'border-red-500 text-red-700 dark:text-red-500 bg-red-50 dark:bg-red-900/10'
                              }`}
                              aria-label={`Value score: ${valueScore} out of 10`}
                              title={`Value Score: ${valueLabel}`}
                            >
                              {valueScore}
                            </div>
                            <span className='ml-1 text-xs font-medium text-dark-500 dark:text-dark-400 hidden xs:inline'>
                              Value
                            </span>
                          </div>
                        </div>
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
                      <span className='bg-gray-100 dark:bg-dark-900/30 text-dark-700 dark:text-dark-300 px-2 py-1 rounded-md transition-colors duration-200'>
                        {product.specs.color}
                      </span>
                      <span className='bg-gray-100 dark:bg-dark-900/30 text-dark-700 dark:text-dark-300 px-2 py-1 rounded-md transition-colors duration-200'>
                        {product.specs.releaseYear}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}

          {/* Bottom pagination - right aligned */}
          <div className='flex justify-end mt-8'>
            <div className='bg-gray-100/50 dark:bg-dark-900/5 rounded-lg p-1 shadow-sm dark:shadow-none transition-colors duration-200'>
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  maxPagesToShow={5}
                  size='sm'
                  variant='default'
                />
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className='text-center py-12 bg-gray-100 dark:bg-dark-900/10 backdrop-blur-sm border border-gray-200/30 dark:border-dark-800/30 rounded-lg shadow-sm dark:shadow-none transition-colors duration-200'>
          <p className='text-dark-700 dark:text-dark-400 text-lg mb-2 transition-colors duration-200'>
            No {category || 'products'} found matching your filters
          </p>
          <p className='text-dark-600 dark:text-dark-500 mb-6 max-w-md mx-auto transition-colors duration-200'>
            Try adjusting your search or filter criteria to find what you're
            looking for.
          </p>
          <Button
            variant='gradient'
            onClick={clearFilters}
            className='dark:shadow-none'
          >
            Clear All Filters
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProductListPage;
