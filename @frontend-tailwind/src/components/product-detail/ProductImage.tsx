import { useProductDetail } from './ProductDetailContext';

const ProductImage = () => {
  const { product } = useProductDetail();

  if (!product) return null;

  return (
    <div className='p-4 md:p-6 lg:p-8 flex items-start justify-center bg-gray-100 dark:bg-dark-850 h-full transition-colors duration-200'>
      <div className='w-full'>
        <div className='relative rounded-lg overflow-hidden bg-white dark:bg-dark-900 shadow-sm transition-colors duration-200'>
          <div className='aspect-w-1 aspect-h-1'>
            <img
              src={product.image_url}
              alt={product.title}
              className='w-full h-full object-contain p-2'
              loading='lazy'
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductImage;
