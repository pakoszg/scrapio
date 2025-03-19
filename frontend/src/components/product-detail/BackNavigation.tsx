import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useProductDetail } from './ProductDetailContext';
import { beautifyProductType } from '@/utils/beautifyProductType';

const BackNavigation = () => {
  const { product, categoryPath } = useProductDetail();

  if (!product) return null;

  return (
    <div className='mb-6'>
      <Link
        to={categoryPath}
        className='inline-flex items-center text-dark-900 dark:text-white hover:text-purple-700 dark:hover:text-purple-400 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-800 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-dark-950 rounded-md px-2 py-1'
        aria-label={`Back to ${beautifyProductType(product.product_type)}`}
      >
        <ArrowLeftIcon className='h-5 w-5 mr-2' />
        Back to {beautifyProductType(product.product_type)}
      </Link>
    </div>
  );
};

export default BackNavigation;
