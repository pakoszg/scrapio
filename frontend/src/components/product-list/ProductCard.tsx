import { Link } from 'react-router-dom';
import { getValueLabel } from '../../utils/productUtils';
import { classNames } from '../../utils/classNames';
import { ProductCardProps } from './types';
import { useProductList } from './ProductListContext';
import { format } from 'date-fns';
import { getValueScore } from '@/utils/getValueScore';

const ProductCard = ({ product }: Omit<ProductCardProps, 'product_type'>) => {
  const { product_type } = useProductList();

  // Get product scores from specs
  const productScore = product?.product_score || 0;
  const valueScore = getValueScore(product);
  const valueLabel = getValueLabel(valueScore);

  // Format the posted date
  const formattedPostedDate = format(
    new Date(product.posted_at),
    'MMM d, yyyy'
  );

  const productSpecsChips = Object.values(product?.specs)
    .filter(Boolean)
    .map((spec) => (
      <span className='bg-gray-100 dark:bg-dark-900/30 text-dark-700 dark:text-dark-300 px-2 py-1 rounded-md transition-colors duration-200'>
        {spec}
      </span>
    ));

  const productSpecsChipsMobile = Object.values(product?.specs)
    .filter(Boolean)
    .map((spec) => (
      <span className='bg-gray-100 dark:bg-dark-900/30 text-dark-700 dark:text-dark-300 px-2 py-1 rounded-md transition-colors duration-200'>
        {spec}
      </span>
    ));

  return (
    <Link
      key={product.id}
      to={`/product/${product.id}`}
      className='block w-full bg-white dark:bg-dark-800 backdrop-blur-sm border border-gray-200/50 dark:border-dark-800/50 rounded-lg shadow-sm hover:shadow-md dark:shadow-none dark:hover:shadow-none transition-all duration-300 hover:bg-gray-50 dark:hover:bg-dark-750 focus:outline-none focus:ring-2 focus:ring-purple-600'
      aria-label={`View details for ${product.title}`}
    >
      {/* Mobile layout - reordered for better visibility */}
      <div className='block sm:hidden p-4'>
        <div className='flex items-center gap-2 mb-2'>
          <h3 className='text-base font-semibold text-dark-900 dark:text-white transition-colors duration-200'>
            {product.title}
          </h3>
          <span
            className={classNames(
              'text-xs px-2 py-0.5 rounded-full flex-shrink-0 transition-colors duration-200',
              product.status === 'active'
                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
            )}
          >
            {product.status}
          </span>
        </div>

        <div className='flex flex-col mb-2'>
          {!product_type && (
            <span className='text-xs text-purple-600 dark:text-purple-400 font-medium transition-colors duration-200'>
              {product.product_type}
            </span>
          )}
          <span className='text-xs text-gray-600 dark:text-gray-400 transition-colors duration-200'>
            {product.location}
          </span>
          <span className='text-xs text-gray-500 dark:text-gray-500 transition-colors duration-200'>
            Posted: {formattedPostedDate}
          </span>
        </div>

        <div className='flex items-center justify-between mb-3'>
          <span className='text-lg font-bold bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 px-2 py-1 rounded transition-colors duration-200'>
            ${product.price}
          </span>

          <div className='flex items-center gap-2'>
            {/* Quality score */}
            {product?.product_score ? (
              <div
                className={`h-7 w-7 rounded-full flex items-center justify-center font-bold text-xs ${
                  productScore >= 9
                    ? 'bg-gradient-to-br from-green-500 to-green-700 text-white'
                    : productScore >= 8
                    ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
                    : productScore >= 7
                    ? 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-white'
                    : 'bg-gradient-to-br from-red-500 to-red-700 text-white'
                }`}
                aria-label={`Quality score: ${productScore} out of 10`}
                title='Quality Score: Based on comparison to latest MacBook models'
              >
                {productScore}
              </div>
            ) : (
              <div
                className='h-7 w-7 rounded-full flex items-center justify-center font-bold text-white text-xs bg-gradient-to-br from-red-500 to-red-700 shadow-sm'
                aria-label='Quality score not available'
                title='Quality score not available'
              >
                N/A
              </div>
            )}

            {/* Value score */}
            {product?.product_score ? (
              <div
                className={`h-7 w-7 rounded-md flex items-center justify-center font-bold text-xs border-2 ${
                  valueScore >= 7
                    ? 'border-green-500 text-green-700 dark:text-green-500 bg-green-50 dark:bg-green-900/10'
                    : valueScore >= 5
                    ? 'border-blue-500 text-blue-700 dark:text-blue-500 bg-blue-50 dark:bg-blue-900/10'
                    : valueScore >= 3
                    ? 'border-yellow-500 text-yellow-700 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-900/10'
                    : 'border-red-500 text-red-700 dark:text-red-500 bg-red-50 dark:bg-red-900/10'
                }`}
                aria-label={`Value score: ${valueScore} out of 10`}
                title={`Value Score: ${valueLabel}`}
              >
                {valueScore}
              </div>
            ) : (
              <div
                className='h-7 w-7 rounded-md flex items-center justify-center font-bold text-xs border-2 border-red-500 text-red-700 dark:text-red-500 bg-red-50 dark:bg-red-900/10'
                aria-label='Value score not available'
                title='Value score not available'
              >
                -
              </div>
            )}
          </div>
        </div>

        <div className='flex mb-3'>
          <div className='w-24 h-24 flex-shrink-0 rounded-md overflow-hidden mr-4 bg-gray-100 dark:bg-dark-900/50 flex items-center justify-center transition-colors duration-200'>
            <img
              src={product.image_url}
              alt={product.title}
              className='w-full h-full object-contain'
              loading='lazy'
            />
          </div>

          <p className='text-dark-700 dark:text-dark-400 text-sm line-clamp-4 transition-colors duration-200'>
            {product.description}
          </p>
        </div>

        <div className='flex flex-wrap gap-2 text-xs'>
          {productSpecsChipsMobile}
        </div>
      </div>

      {/* Desktop layout - unchanged */}
      <div className='hidden sm:flex items-start p-4'>
        <div className='w-24 h-24 flex-shrink-0 rounded-md overflow-hidden mr-4 bg-gray-100 dark:bg-dark-900/50 flex items-center justify-center transition-colors duration-200'>
          <img
            src={product.image_url}
            alt={product.title}
            className='w-full h-full object-contain'
            loading='lazy'
          />
        </div>

        <div className='flex-grow min-w-0'>
          <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2'>
            <div>
              <div className='flex items-center gap-2'>
                <h3 className='text-base font-semibold text-dark-900 dark:text-white truncate pr-2 mb-1 transition-colors duration-200'>
                  {product.title}
                </h3>
                <span
                  className={classNames(
                    'text-xs px-2 py-0.5 rounded-full flex-shrink-0 transition-colors duration-200',
                    product.status === 'active'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                  )}
                >
                  {product.status}
                </span>
              </div>
              <div className='flex flex-col'>
                {!product_type && (
                  <span className='text-xs text-purple-600 dark:text-purple-400 font-medium transition-colors duration-200'>
                    {product.product_type}
                  </span>
                )}
                <span className='text-xs text-gray-600 dark:text-gray-400 transition-colors duration-200'>
                  {product.location}
                </span>
                <span className='text-xs text-gray-500 dark:text-gray-500 transition-colors duration-200'>
                  Posted: {formattedPostedDate}
                </span>
              </div>
            </div>

            <div className='flex flex-wrap items-center gap-2 flex-shrink-0 mt-1 sm:mt-0'>
              {/* Price */}
              <span className='text-lg font-bold bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 px-2 py-1 rounded transition-colors duration-200'>
                ${product.price}
              </span>

              {/* Score indicators */}
              <div className='flex items-center gap-2 border-l border-gray-200 dark:border-dark-700 pl-2 ml-1'>
                {/* Quality score */}
                <div className='flex items-center'>
                  {product?.product_score ? (
                    <div
                      className={`h-7 w-7 rounded-full flex items-center justify-center font-bold text-xs ${
                        productScore >= 9
                          ? 'bg-gradient-to-br from-green-500 to-green-700 text-white'
                          : productScore >= 8
                          ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
                          : productScore >= 7
                          ? 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-white'
                          : 'bg-gradient-to-br from-red-500 to-red-700 text-white'
                      }`}
                      aria-label={`Quality score: ${productScore} out of 10`}
                      title='Quality Score: Based on comparison to latest MacBook models'
                    >
                      {productScore}
                    </div>
                  ) : (
                    <div
                      className='h-7 w-7 rounded-full flex items-center justify-center font-bold text-white text-xs bg-gradient-to-br from-red-500 to-red-700 shadow-sm'
                      aria-label='Quality score not available'
                      title='Quality score not available'
                    >
                      N/A
                    </div>
                  )}
                  <span className='ml-1 text-xs font-medium text-dark-500 dark:text-dark-400 hidden xs:inline'>
                    Quality
                  </span>
                </div>

                {/* Value score */}

                <div className='flex items-center'>
                  {product?.product_score ? (
                    <div
                      className={`h-7 w-7 rounded-md flex items-center justify-center font-bold text-xs border-2 ${
                        valueScore >= 7
                          ? 'border-green-500 text-green-700 dark:text-green-500 bg-green-50 dark:bg-green-900/10'
                          : valueScore >= 5
                          ? 'border-blue-500 text-blue-700 dark:text-blue-500 bg-blue-50 dark:bg-blue-900/10'
                          : valueScore >= 3
                          ? 'border-yellow-500 text-yellow-700 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-900/10'
                          : 'border-red-500 text-red-700 dark:text-red-500 bg-red-50 dark:bg-red-900/10'
                      }`}
                      aria-label={`Value score: ${valueScore} out of 10`}
                      title={`Value Score: ${valueLabel}`}
                    >
                      {valueScore}
                    </div>
                  ) : (
                    <div
                      className='h-7 w-7 rounded-md flex items-center justify-center font-bold text-xs border-2 border-red-500 text-red-700 dark:text-red-500 bg-red-50 dark:bg-red-900/10'
                      aria-label='Value score not available'
                      title='Value score not available'
                    >
                      -
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <p className='text-dark-700 dark:text-dark-400 text-sm line-clamp-2 mb-3 transition-colors duration-200'>
            {product.description}
          </p>

          <div className='flex flex-wrap gap-2 text-xs'>
            {productSpecsChips}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
