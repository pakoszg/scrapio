import Pagination from '../ui/Pagination';
import { useProductList } from './ProductListContext';

const PaginationControls = () => {
  const {
    currentPage,
    totalPages,
    indexOfFirstItem,
    indexOfLastItem,
    filteredProducts,
    handlePageChange,
    activeFilterCount,
    clearFilters,
  } = useProductList();

  return (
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
  );
};

export default PaginationControls;
