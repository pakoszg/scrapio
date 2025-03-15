import { useParams } from 'react-router-dom';
import { ProductDetailPage } from '../components/product-detail';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);

  return <ProductDetailPage productId={productId} />;
};

export default ProductDetail;
