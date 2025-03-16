import { useProductDetail } from './ProductDetailContext';

const ScoreSection = () => {
  const { product, valueScore, valueColorClass, valueLabel } =
    useProductDetail();

  if (!product) return null;

  // Get the product score from specs
  const productScore = product.specs.product_score;

  return (
    <div className='flex items-center space-x-6 mb-8'>
      {/* Quality Score */}
      <div className='flex items-center'>
        <div
          className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg ${
            productScore >= 9
              ? 'bg-gradient-to-br from-green-500 to-green-700 text-white'
              : productScore >= 8
              ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
              : productScore >= 7
              ? 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-white'
              : 'bg-gradient-to-br from-red-500 to-red-700 text-white'
          } shadow-md`}
          aria-label={`Product score: ${productScore} out of 10`}
        >
          {productScore}
        </div>
        <div className='ml-2'>
          <span className='text-xs uppercase text-dark-500 dark:text-dark-400 font-medium tracking-wider block transition-colors duration-200'>
            Quality
          </span>
          <span className='text-dark-900 dark:text-white font-medium transition-colors duration-200'>
            {productScore >= 9
              ? 'Excellent'
              : productScore >= 8
              ? 'Very Good'
              : productScore >= 7
              ? 'Good'
              : 'Average'}
          </span>
          <span className='text-xs text-dark-500 dark:text-dark-400 block mt-0.5 transition-colors duration-200'>
            Compared to latest models
          </span>
        </div>
      </div>

      {/* Value Score */}
      <div className='flex items-center'>
        <div
          className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg ${valueColorClass} shadow-md`}
          aria-label={`Value score: ${valueScore} out of 10`}
        >
          {valueScore}
        </div>
        <div className='ml-2'>
          <span className='text-xs uppercase text-dark-500 dark:text-dark-400 font-medium tracking-wider block transition-colors duration-200'>
            Value
          </span>
          <span className='text-dark-900 dark:text-white font-medium transition-colors duration-200'>
            {valueLabel}
          </span>
          <span className='text-xs text-dark-500 dark:text-dark-400 block mt-0.5 transition-colors duration-200'>
            Quality relative to price
          </span>
        </div>
      </div>
    </div>
  );
};

export default ScoreSection;
