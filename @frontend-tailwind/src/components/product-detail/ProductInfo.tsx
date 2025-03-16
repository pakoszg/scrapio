import { useProductDetail } from './ProductDetailContext';
import ProductHeader from './ProductHeader';
import ScoreSection from './ScoreSection';
import ActionButtons from './ActionButtons';
import SpecificationsList from './SpecificationsList';
import ScoringSystem from './ScoringSystem';

const ProductInfo = () => {
  const { product } = useProductDetail();

  if (!product) return null;

  // Determine if the description is long (more than 300 characters)
  const isLongDescription = product.description.length > 300;

  return (
    <div className='p-4 md:p-6 lg:p-8 h-full overflow-y-auto'>
      <ProductHeader />
      <ScoreSection />

      {/* Description section with overflow handling for long content */}
      <div className={`mb-6 ${isLongDescription ? 'relative' : ''}`}>
        <h3 className='text-lg font-semibold text-dark-900 dark:text-white mb-2 transition-colors duration-200'>
          Description
        </h3>
        <div
          className={`text-dark-700 dark:text-dark-300 leading-relaxed transition-colors duration-200 ${
            isLongDescription
              ? 'max-h-[250px] overflow-y-auto pr-2 custom-scrollbar'
              : ''
          }`}
        >
          <p>{product.description}</p>
        </div>
      </div>

      {/* Visit website button */}
      <ActionButtons />

      {/* Specifications section */}
      <div className='mb-8'>
        <SpecificationsList />
      </div>

      {/* Scoring system section */}
      <div className='mb-8'>
        <ScoringSystem />
      </div>
    </div>
  );
};

export default ProductInfo;
