import { useProductDetail } from './ProductDetailContext';
import ProductHeader from './ProductHeader';
import ScoreSection from './ScoreSection';
import ActionButtons from './ActionButtons';
import SpecificationsList from './SpecificationsList';
import ScoringSystem from './ScoringSystem';

const ProductInfo = () => {
  const { product } = useProductDetail();

  if (!product) return null;

  return (
    <div className='p-8'>
      <ProductHeader />
      <ScoreSection />

      <p className='text-dark-700 dark:text-dark-300 text-lg mb-8 leading-relaxed transition-colors duration-200'>
        {product.description}
      </p>

      <ActionButtons />
      <SpecificationsList />
      <ScoringSystem />
    </div>
  );
};

export default ProductInfo;
