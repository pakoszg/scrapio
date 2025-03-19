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
  product_type,
  searchPlaceholder = 'Search products...',
}: ProductListPageProps) => {
  return (
    <ProductListProvider
      title={title}
      description={description}
      product_type={product_type}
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
    <div className='bg-gray-100 dark:bg-transparent p-4 sm:p-6 rounded-xl shadow-sm dark:shadow-none border border-gray-200 dark:border-transparent transition-colors duration-200'>
      {/* Page Header with improved visual hierarchy */}
      <div className='mb-6'>
        <h1 className='text-2xl sm:text-3xl font-bold text-dark-900 dark:text-white mb-1 transition-colors duration-200'>
          {title}
        </h1>
        <p className='text-dark-800 dark:text-dark-400 text-base sm:text-lg transition-colors duration-200'>
          {description}
        </p>
      </div>

      {/* Search and Filter Controls */}
      <div className='mb-6'>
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
