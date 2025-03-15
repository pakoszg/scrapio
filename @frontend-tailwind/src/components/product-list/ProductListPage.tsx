import { ProductListPageProps } from './types';
import { ProductListProvider, useProductList } from './ProductListContext';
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
  return (
    <ProductListProvider
      title={title}
      description={description}
      category={category}
      searchPlaceholder={searchPlaceholder}
    >
      <ProductListContent />
    </ProductListProvider>
  );
};

// Separate component that consumes the context
const ProductListContent = () => {
  const { title, description, filteredProducts, currentItems, totalPages } =
    useProductList();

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
        <SearchBar />
        <FilterPanel />
      </div>

      {/* Pagination Controls */}
      <PaginationControls />

      {/* Product List */}
      {filteredProducts.length > 0 ? (
        <div className='space-y-4'>
          {/* Product Cards */}
          {currentItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {/* Bottom pagination - right aligned */}
          <div className='flex justify-end mt-8'>
            <div className='bg-gray-100/50 dark:bg-dark-900/5 rounded-lg p-1 shadow-sm dark:shadow-none transition-colors duration-200'>
              {totalPages > 1 && <PaginationControls />}
            </div>
          </div>
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
};

export default ProductListPage;
