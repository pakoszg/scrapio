import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { ProductNotFoundProps } from './types';

const ProductNotFound = ({ message }: ProductNotFoundProps) => {
  return (
    <div className='text-center py-16 px-4'>
      <div className='max-w-md mx-auto'>
        <h2 className='text-2xl font-bold text-dark-900 dark:text-white mb-4 transition-colors duration-200'>
          Product not found
        </h2>
        <p className='text-dark-700 dark:text-dark-400 mb-8 transition-colors duration-200'>
          {message ||
            "The product you're looking for doesn't exist or has been removed from Scrapio."}
        </p>
        <Link
          to='/'
          className='inline-flex items-center text-dark-900 dark:text-white hover:text-purple-700 dark:hover:text-purple-400 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-800 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-dark-950 rounded-md px-2 py-1'
          aria-label='Return to all products on Scrapio'
        >
          <ArrowLeftIcon className='h-5 w-5 mr-2' />
          Back to All Products
        </Link>
      </div>
    </div>
  );
};

export default ProductNotFound;
