import { useState, useEffect } from 'react';
import { dummyProducts } from '../../data/dummyData';
import { calculateValueScore } from '../../utils/productUtils';
import { ProductListPageProps } from './types';
import SearchBar from './SearchBar';
import FilterPanel from './FilterPanel';
import PaginationControls from './PaginationControls';
import ProductCard from './ProductCard';
import EmptyState from './EmptyState';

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
        <div className='mt-3 flex flex-wrap gap-4 text-xs text-dark-600 dark:text-dark-400'>
          <div className='flex items-center'>
            <div className='h-5 w-5 rounded-full flex items-center justify-center font-bold text-xs bg-gradient-to-br from-green-500 to-green-700 text-white mr-1.5'>
              9+
            </div>
            <span>Quality score (specs vs latest models)</span>
          </div>
          <div className='flex items-center'>
            <div className='h-5 w-5 rounded-md border-2 border-green-500 text-green-700 bg-green-50 dark:bg-green-900/10 flex items-center justify-center text-xs font-bold mr-1.5'>
              7+
            </div>
            <span>Value score (quality vs price)</span>
          </div>
        </div>
      </div>

      {/* Search and Filter Controls */}
      <div className='mb-6 bg-white dark:bg-dark-800 backdrop-blur-sm rounded-xl p-4 shadow-md dark:shadow-none border border-gray-200/30 dark:border-dark-800/30 transition-colors duration-200'>
        <SearchBar
          searchPlaceholder={searchPlaceholder}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          isSearchFocused={isSearchFocused}
          setIsSearchFocused={setIsSearchFocused}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          activeFilterCount={activeFilterCount}
        />

        <FilterPanel
          category={category}
          showFilters={showFilters}
          activeFilterCount={activeFilterCount}
          categoryFilter={categoryFilter}
          processorFilter={processorFilter}
          ramFilter={ramFilter}
          storageFilter={storageFilter}
          screenSizeFilter={screenSizeFilter}
          statusFilter={statusFilter}
          scoreFilter={scoreFilter}
          valueFilter={valueFilter}
          itemsPerPage={itemsPerPage}
          processors={processors}
          ramOptions={ramOptions}
          storageOptions={storageOptions}
          screenSizes={screenSizes}
          setCategoryFilter={setCategoryFilter}
          setProcessorFilter={setProcessorFilter}
          setRamFilter={setRamFilter}
          setStorageFilter={setStorageFilter}
          setScreenSizeFilter={setScreenSizeFilter}
          setStatusFilter={setStatusFilter}
          setScoreFilter={setScoreFilter}
          setValueFilter={setValueFilter}
          setItemsPerPage={setItemsPerPage}
          clearFilters={clearFilters}
        />
      </div>

      {/* Pagination Controls */}
      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        indexOfFirstItem={indexOfFirstItem}
        indexOfLastItem={indexOfLastItem}
        totalItems={filteredProducts.length}
        onPageChange={handlePageChange}
        activeFilterCount={activeFilterCount}
        clearFilters={clearFilters}
      />

      {/* Product List */}
      {filteredProducts.length > 0 ? (
        <div className='space-y-4'>
          {/* Product Cards */}
          {currentItems.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              category={category}
            />
          ))}

          {/* Bottom pagination - right aligned */}
          <div className='flex justify-end mt-8'>
            <div className='bg-gray-100/50 dark:bg-dark-900/5 rounded-lg p-1 shadow-sm dark:shadow-none transition-colors duration-200'>
              {totalPages > 1 && (
                <PaginationControls
                  currentPage={currentPage}
                  totalPages={totalPages}
                  indexOfFirstItem={indexOfFirstItem}
                  indexOfLastItem={indexOfLastItem}
                  totalItems={filteredProducts.length}
                  onPageChange={handlePageChange}
                  activeFilterCount={activeFilterCount}
                  clearFilters={clearFilters}
                />
              )}
            </div>
          </div>
        </div>
      ) : (
        <EmptyState category={category} clearFilters={clearFilters} />
      )}
    </div>
  );
};

export default ProductListPage;
