import Button from '../ui/Button';
import { useProductList } from './ProductListContext';

const EmptyState = () => {
  const { product_type, clearFilters } = useProductList();

  return (
    <div className='text-center py-12 bg-gray-100 dark:bg-dark-900/10 backdrop-blur-sm border border-gray-200/30 dark:border-dark-800/30 rounded-lg shadow-sm dark:shadow-none transition-colors duration-200'>
      <p className='text-dark-700 dark:text-dark-400 text-lg mb-2 transition-colors duration-200'>
        No {product_type || 'products'} found matching your filters
      </p>
      <p className='text-dark-600 dark:text-dark-500 mb-6 max-w-md mx-auto transition-colors duration-200'>
        Try adjusting your search or filter criteria to find what you're looking
        for.
      </p>
      <Button
        variant='gradient'
        onClick={clearFilters}
        className='dark:shadow-none'
      >
        Clear All Filters
      </Button>
    </div>
  );
};

export default EmptyState;
