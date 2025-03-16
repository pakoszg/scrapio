import {
  ProductDetailProvider,
  useProductDetail,
} from './ProductDetailContext';
import BackNavigation from './BackNavigation';
import ProductImage from './ProductImage';
import ProductInfo from './ProductInfo';
import ProductNotFound from './ProductNotFound';
import { useParams } from 'react-router-dom';

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);

  return (
    <ProductDetailProvider productId={productId}>
      <ProductDetailContent />
    </ProductDetailProvider>
  );
};

const ProductDetailContent = () => {
  const { product } = useProductDetail();

  if (!product) {
    return <ProductNotFound />;
  }

  return (
    <div className='max-w-7xl mx-auto'>
      <BackNavigation />
      <div className='bg-white dark:bg-dark-800 rounded-xl shadow-md overflow-hidden transition-colors duration-200'>
        <div className='flex flex-col lg:flex-row'>
          <div className='lg:w-2/5 xl:w-1/3'>
            <ProductImage />
          </div>
          <div className='lg:w-3/5 xl:w-2/3'>
            <ProductInfo />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
