import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import { useProductDetail } from './ProductDetailContext';

const ActionButtons = () => {
  const { product } = useProductDetail();

  if (!product) return null;

  return (
    <div className='mb-8'>
      <a
        href={product.website_url}
        target='_blank'
        rel='noopener noreferrer'
        className='w-full px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center bg-gradient-to-r from-purple-800 to-orange-800 hover:from-purple-900 hover:to-orange-900 text-white shadow-sm'
        aria-label='Visit website to purchase this product'
      >
        <ArrowTopRightOnSquareIcon className='h-5 w-5 mr-2' />
        Visit Website
      </a>
    </div>
  );
};

export default ActionButtons;
