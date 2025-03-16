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

      {/* Two-column layout for action buttons and specifications on larger screens */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8'>
        <div className='space-y-6'>
          <ActionButtons />
          <SpecificationsList />
        </div>

        <div className='border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-dark-700 pt-6 lg:pt-0 lg:pl-6 transition-colors duration-200'>
          <ScoringSystem />
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
