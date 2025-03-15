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
    <div>
      <BackNavigation />
      <div className='bg-white dark:bg-dark-800 rounded-xl shadow-md overflow-hidden transition-colors duration-200'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          <ProductImage />
          <ProductInfo />
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
