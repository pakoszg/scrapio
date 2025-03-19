import { useProductDetail } from './ProductDetailContext';

type ScoreIndicatorProps = {
  score: number | null | undefined;
  size?: 'sm' | 'lg';
  label?: string;
  statusText?: string;
  description?: string;
  isHollow?: boolean;
};

const ScoreIndicator = ({
  score,
  size = 'lg',
  label,
  statusText,
  description,
  isHollow = false,
}: ScoreIndicatorProps) => {
  const dimensions = size === 'lg' ? 'h-12 w-12' : 'h-7 w-7';
  const textSize = size === 'lg' ? 'text-lg' : 'text-xs';

  // Quality score specific styles and content
  let scoreDisplay: string | number = score ?? (isHollow ? '-' : 'N/A');
  let shape = isHollow ? 'rounded-md' : 'rounded-full';
  let styleClasses = '';

  if (!score) {
    styleClasses = isHollow
      ? `${shape} border-2 border-red-500 text-red-700 dark:text-red-500 bg-red-50 dark:bg-red-900/10`
      : `${shape} text-white bg-gradient-to-br from-red-500 to-red-700`;
  } else if (isHollow) {
    // Value score style - hollow with border
    styleClasses = `${shape} border-2 ${
      score >= 7
        ? 'border-green-500 text-green-700 dark:text-green-500 bg-green-50 dark:bg-green-900/10'
        : score >= 5
        ? 'border-blue-500 text-blue-700 dark:text-blue-500 bg-blue-50 dark:bg-blue-900/10'
        : score >= 3
        ? 'border-yellow-500 text-yellow-700 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-900/10'
        : 'border-red-500 text-red-700 dark:text-red-500 bg-red-50 dark:bg-red-900/10'
    }`;
  } else {
    // Quality score style - filled gradient
    styleClasses = `${shape} ${
      score >= 9
        ? 'bg-gradient-to-br from-green-500 to-green-700 text-white'
        : score >= 8
        ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
        : score >= 7
        ? 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-white'
        : 'bg-gradient-to-br from-red-500 to-red-700 text-white'
    }`;
  }

  const notAvailableText = isHollow
    ? 'Could not calculate value score'
    : 'Product score not available';
  const ariaLabel = isHollow ? 'Value score' : 'Quality score';

  return (
    <div className='flex items-center'>
      <div
        className={`${dimensions} flex items-center justify-center font-bold ${textSize} ${styleClasses} shadow-md`}
        aria-label={`${ariaLabel}: ${
          score ? score + ' out of 10' : 'not available'
        }`}
      >
        {scoreDisplay}
      </div>
      <div className='ml-2'>
        <span className='text-xs uppercase text-dark-500 dark:text-dark-400 font-medium tracking-wider block transition-colors duration-200'>
          {label}
        </span>
        <span className='text-dark-900 dark:text-white font-medium transition-colors duration-200'>
          {!score ? 'Not Available' : statusText}
        </span>
        <span className='text-xs text-dark-500 dark:text-dark-400 block mt-0.5 transition-colors duration-200'>
          {!score ? notAvailableText : description}
        </span>
      </div>
    </div>
  );
};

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
