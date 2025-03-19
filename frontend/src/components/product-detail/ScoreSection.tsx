import { useProductDetail } from './ProductDetailContext';
import ScoreIndicator from '../common/ScoreIndicator';

const ScoreSection = () => {
  const { product, valueScore, valueLabel } = useProductDetail();

  if (!product) return null;

  // Get the product score from specs
  const productScore = product.product_score;

  // Calculate quality status text
  const qualityStatusText = productScore
    ? productScore >= 9
      ? 'Excellent'
      : productScore >= 8
      ? 'Very Good'
      : productScore >= 7
      ? 'Good'
      : 'Average'
    : 'Not Available';

  return (
    <div className='flex items-center space-x-6 mb-8'>
      <ScoreIndicator
        score={productScore}
        label='Quality'
        statusText={qualityStatusText}
        description='Compared to latest models'
      />
      <ScoreIndicator
        score={valueScore}
        label='Value'
        statusText={valueLabel}
        description='Quality relative to price'
        isHollow
      />
    </div>
  );
};

export default ScoreSection;
