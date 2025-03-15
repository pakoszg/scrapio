import { useProductDetail } from './ProductDetailContext';

const ProductImage = () => {
  const { product } = useProductDetail();

  if (!product) return null;

  return (
    <div className='p-8 flex items-center justify-center bg-gray-100 dark:bg-dark-850 relative transition-colors duration-200'>
      <div className='w-full max-w-md'>
        <div className='aspect-w-4 aspect-h-3 bg-gray-200 dark:bg-dark-900 rounded-lg overflow-hidden transition-colors duration-200'>
          <img
            src={product.imageUrl}
            alt={product.title}
            className='w-full h-full object-contain'
            loading='lazy'
          />
        </div>
      </div>
    </div>
  );
};

export default ProductImage;
