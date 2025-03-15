import {
  HeartIcon,
  CheckIcon,
  ArrowTopRightOnSquareIcon,
} from '@heroicons/react/24/outline';
import { useProductDetail } from './ProductDetailContext';

const ActionButtons = () => {
  const {
    product,
    state: { addedToWishlist },
    toggleWishlist,
  } = useProductDetail();

  if (!product) return null;

  return (
    <div className='flex flex-col sm:flex-row gap-3 mb-8'>
      <button
        className={`flex-1 px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center ${
          addedToWishlist
            ? 'bg-gradient-to-r from-purple-900/80 to-orange-900/80 text-orange-300 border border-orange-800'
            : 'bg-gray-200 dark:bg-dark-700 text-dark-900 dark:text-white hover:bg-gray-300 dark:hover:bg-dark-600 transition-colors duration-200'
        }`}
        onClick={toggleWishlist}
        aria-pressed={addedToWishlist}
        aria-label='Add to wishlist'
      >
        {addedToWishlist ? (
          <>
            <CheckIcon className='h-5 w-5 mr-2' />
            Added to Wishlist
          </>
        ) : (
          <>
            <HeartIcon className='h-5 w-5 mr-2' />
            Add to Wishlist
          </>
        )}
      </button>
      <a
        href={product.websiteUrl}
        target='_blank'
        rel='noopener noreferrer'
        className='flex-1 px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center bg-gradient-to-r from-purple-800 to-orange-800 hover:from-purple-900 hover:to-orange-900 text-white'
        aria-label='Visit website to purchase this product'
      >
        <ArrowTopRightOnSquareIcon className='h-5 w-5 mr-2' />
        Visit on Website
      </a>
    </div>
  );
};

export default ActionButtons;
