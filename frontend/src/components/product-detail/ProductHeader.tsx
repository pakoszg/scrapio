import { formatPrice } from '@/utils/formatPrice';
import { useProductDetail } from './ProductDetailContext';
import { format } from 'date-fns';

const ProductHeader = () => {
  const { product } = useProductDetail();

  if (!product) return null;

  // Format the posted date
  const formattedPostedDate = format(
    new Date(product.posted_at),
    'MMM d, yyyy'
  );

  return (
    <>
      <div className='flex items-center gap-3 mb-3'>
        <h1 className='text-2xl md:text-3xl font-bold text-dark-900 dark:text-white transition-colors duration-200'>
          {product.title}
        </h1>
        <span
          className={`text-sm px-3 py-1 rounded-full font-medium self-start mt-1.5 transition-colors duration-200 ${
            product.status === 'active'
              ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
              : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
          }`}
        >
          {product.status}
        </span>
      </div>

      <div className='flex flex-col mb-3'>
        <div className='flex items-center space-x-2 text-gray-600 dark:text-gray-400 transition-colors duration-200'>
          <span className='text-sm'>Location: {product.location}</span>
        </div>
        <div className='flex items-center space-x-2 text-gray-500 dark:text-gray-500 transition-colors duration-200'>
          <span className='text-sm'>Posted: {formattedPostedDate}</span>
        </div>
      </div>

      <div className='flex items-center mb-6'>
        <span className='text-3xl font-bold bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 px-3 py-1.5 rounded transition-colors duration-200'>
          {formatPrice(product.price)}
        </span>
      </div>
    </>
  );
};

export default ProductHeader;
