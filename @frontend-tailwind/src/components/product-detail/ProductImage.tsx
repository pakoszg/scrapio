import { useProductDetail } from './ProductDetailContext';

const ProductImage = () => {
  const { product } = useProductDetail();

  if (!product) return null;

  return (
    <div className='p-4 md:p-6 lg:p-8 flex items-center justify-center bg-gray-100 dark:bg-dark-850 h-full transition-colors duration-200'>
      <div className='w-full'>
        <div className='relative rounded-lg overflow-hidden bg-white dark:bg-dark-900 shadow-sm transition-colors duration-200'>
          <div className='aspect-w-1 aspect-h-1'>
            <img
              src={product.imageUrl}
              alt={product.title}
              className='w-full h-full object-contain p-2'
              loading='lazy'
            />
          </div>
          <div className='absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/10 to-transparent p-2'>
            <span className='text-xs text-dark-500 dark:text-dark-400 block text-center'>
              {product.specs.condition} condition
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductImage;
