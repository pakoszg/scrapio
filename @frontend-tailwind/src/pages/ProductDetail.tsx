import { useParams, Link } from 'react-router-dom';
import { dummyProducts } from '../data/dummyData';
import {
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon,
  HeartIcon,
  CheckIcon,
  CpuChipIcon,
  ComputerDesktopIcon,
  DeviceTabletIcon,
  CubeIcon,
  TagIcon,
  PaintBrushIcon,
  CalendarDaysIcon,
  ScaleIcon,
} from '@heroicons/react/24/outline';
import { useState } from 'react';
import {
  calculateValueScore,
  getValueScoreColorClass,
  getValueLabel,
} from '../utils/productUtils';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = dummyProducts.find((p) => p.id === Number(id));
  const [addedToWishlist, setAddedToWishlist] = useState(false);

  // Calculate value score
  const valueScore = product
    ? calculateValueScore(product.score, product.price)
    : 0;
  const valueColorClass = getValueScoreColorClass(valueScore);
  const valueLabel = getValueLabel(valueScore);

  if (!product) {
    return (
      <div className='text-center py-16 px-4'>
        <div className='max-w-md mx-auto'>
          <h2 className='text-2xl font-bold text-dark-900 dark:text-white mb-4 transition-colors duration-200'>
            Product not found
          </h2>
          <p className='text-dark-700 dark:text-dark-400 mb-8 transition-colors duration-200'>
            The product you're looking for doesn't exist or has been removed
            from Scrapio.
          </p>
          <Link
            to='/'
            className='inline-flex items-center text-dark-900 dark:text-white hover:text-purple-700 dark:hover:text-purple-400 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-800 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-dark-950 rounded-md px-2 py-1'
            aria-label='Return to all products on Scrapio'
          >
            <ArrowLeftIcon className='h-5 w-5 mr-2' />
            Back to All Products
          </Link>
        </div>
      </div>
    );
  }

  const categoryPath =
    product.category === 'MacBook Pro' ? '/macbook-pro' : '/macbook-air';

  const handleAddToWishlist = () => {
    setAddedToWishlist(!addedToWishlist);
  };

  // Format specs with icons for better visual hierarchy
  const specsList = [
    {
      name: 'Processor',
      value: product.specs.processor,
      icon: CpuChipIcon,
    },
    {
      name: 'RAM',
      value: product.specs.ram,
      icon: ComputerDesktopIcon,
    },
    {
      name: 'Storage',
      value: product.specs.storage,
      icon: CubeIcon,
    },
    {
      name: 'Screen Size',
      value: product.specs.screenSize,
      icon: DeviceTabletIcon,
    },
    {
      name: 'Color',
      value: product.specs.color,
      icon: PaintBrushIcon,
    },
    {
      name: 'Release Year',
      value: product.specs.releaseYear.toString(),
      icon: CalendarDaysIcon,
    },
    {
      name: 'Condition',
      value: product.condition,
      icon: TagIcon,
    },
  ];

  return (
    <div>
      {/* Back navigation with improved accessibility */}
      <div className='mb-6'>
        <Link
          to={categoryPath}
          className='inline-flex items-center text-dark-900 dark:text-white hover:text-purple-700 dark:hover:text-purple-400 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-800 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-dark-950 rounded-md px-2 py-1'
          aria-label={`Back to ${product.category}`}
        >
          <ArrowLeftIcon className='h-5 w-5 mr-2' />
          Back to {product.category}
        </Link>
      </div>

      <div className='bg-white dark:bg-dark-800 rounded-xl shadow-md overflow-hidden transition-colors duration-200'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          {/* Product Image with improved visual presentation */}
          <div className='p-8 flex items-center justify-center bg-gray-100 dark:bg-dark-850 relative transition-colors duration-200'>
            <div className='w-full max-w-md'>
              <div className='aspect-w-4 aspect-h-3 bg-gray-200 dark:bg-dark-900 rounded-lg overflow-hidden transition-colors duration-200'>
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className='w-full h-full object-contain'
                  loading='lazy'
                />
              </div>
            </div>
          </div>

          {/* Product Info with improved hierarchy and spacing */}
          <div className='p-8'>
            <div className='mb-1'>
              <span className='text-dark-600 dark:text-dark-400 text-sm transition-colors duration-200'>
                Released: {product.specs.releaseYear}
              </span>
            </div>

            <div className='flex items-center gap-3 mb-3'>
              <h1 className='text-2xl md:text-3xl font-bold text-dark-900 dark:text-white transition-colors duration-200'>
                {product.title}
              </h1>
              <span
                className={`text-sm px-3 py-1 rounded-full font-medium self-start mt-1.5 transition-colors duration-200 ${
                  product.status === 'active'
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                }`}
              >
                {product.status}
              </span>
            </div>

            <div className='flex items-center mb-6'>
              <span className='text-3xl font-bold text-orange-600 dark:text-orange-500'>
                ${product.price}
              </span>
            </div>

            {/* Value and Score Information */}
            <div className='flex items-center space-x-6 mb-8'>
              {/* Score indicator */}
              <div className='flex items-center'>
                <div
                  className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    product.score >= 9
                      ? 'bg-gradient-to-br from-green-500 to-green-700 text-white'
                      : product.score >= 8
                      ? 'bg-gradient-to-br from-blue-500 to-blue-700 text-white'
                      : product.score >= 7
                      ? 'bg-gradient-to-br from-yellow-500 to-yellow-700 text-white'
                      : 'bg-gradient-to-br from-red-500 to-red-700 text-white'
                  } shadow-md`}
                  aria-label={`Product score: ${product.score} out of 10`}
                >
                  {product.score}
                </div>
                <div className='ml-2'>
                  <span className='text-xs uppercase text-dark-500 dark:text-dark-400 font-medium tracking-wider block transition-colors duration-200'>
                    Quality
                  </span>
                  <span className='text-dark-900 dark:text-white font-medium transition-colors duration-200'>
                    {product.score >= 9
                      ? 'Excellent'
                      : product.score >= 8
                      ? 'Very Good'
                      : product.score >= 7
                      ? 'Good'
                      : 'Average'}
                  </span>
                  <span className='text-xs text-dark-500 dark:text-dark-400 block mt-0.5 transition-colors duration-200'>
                    Compared to latest models
                  </span>
                </div>
              </div>

              {/* Value indicator */}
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

            <p className='text-dark-700 dark:text-dark-300 text-lg mb-8 leading-relaxed transition-colors duration-200'>
              {product.description}
            </p>

            {/* Action buttons with feedback */}
            <div className='flex flex-col sm:flex-row gap-3 mb-8'>
              <button
                className={`flex-1 px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center ${
                  addedToWishlist
                    ? 'bg-gradient-to-r from-purple-900/80 to-orange-900/80 text-orange-300 border border-orange-800'
                    : 'bg-gray-200 dark:bg-dark-700 text-dark-900 dark:text-white hover:bg-gray-300 dark:hover:bg-dark-600 transition-colors duration-200'
                }`}
                onClick={handleAddToWishlist}
                aria-pressed={addedToWishlist}
                aria-label='Add to wishlist'
              >
                {addedToWishlist ? (
                  <>
                    <CheckIcon className='h-5 w-5 mr-2' />
                    Added to Wishlist
                  </>
                ) : (
                  <>
                    <HeartIcon className='h-5 w-5 mr-2' />
                    Add to Wishlist
                  </>
                )}
              </button>
              <a
                href={product.websiteUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='flex-1 px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center bg-gradient-to-r from-purple-800 to-orange-800 hover:from-purple-900 hover:to-orange-900 text-white'
                aria-label='Visit website to purchase this product'
              >
                <ArrowTopRightOnSquareIcon className='h-5 w-5 mr-2' />
                Visit on Website
              </a>
            </div>

            {/* Specifications with improved visual hierarchy */}
            <div className='border-t border-gray-200 dark:border-dark-700 pt-6 mb-6 transition-colors duration-200'>
              <h2 className='text-lg font-semibold text-dark-900 dark:text-white mb-4 transition-colors duration-200'>
                Specifications
              </h2>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5'>
                {specsList.map((spec) => (
                  <div key={spec.name} className='flex items-start group'>
                    {spec.icon && (
                      <div className='mt-0.5 mr-3 text-gray-500 dark:text-dark-500 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200 w-5 flex-shrink-0'>
                        <spec.icon className='h-5 w-5' />
                      </div>
                    )}
                    <div className='flex-1 min-w-0'>
                      <h3 className='text-sm font-medium text-dark-600 dark:text-dark-400 mb-1 transition-colors duration-200'>
                        {spec.name}
                      </h3>
                      <p className='text-dark-900 dark:text-white font-medium transition-colors duration-200'>
                        {spec.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Value score explanation */}
            <div className='bg-gray-50 dark:bg-dark-900/20 rounded-lg p-4 border border-gray-200/50 dark:border-dark-700/50 mb-6 transition-colors duration-200'>
              <h3 className='text-base font-medium text-dark-900 dark:text-white mb-2 transition-colors duration-200 flex items-center'>
                <ScaleIcon className='h-5 w-5 mr-2 text-purple-600 dark:text-purple-400' />
                About Our Scoring System
              </h3>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <h4 className='text-sm font-medium text-dark-800 dark:text-white mb-1 transition-colors duration-200'>
                    Quality Score
                  </h4>
                  <p className='text-dark-700 dark:text-dark-400 text-sm mb-2 transition-colors duration-200'>
                    The Quality Score is calculated by comparing specs against
                    the latest and strongest MacBooks. We map each component
                    (processor, RAM, storage, etc.) to a weighted value based on
                    current technology standards.
                  </p>
                </div>
                <div>
                  <h4 className='text-sm font-medium text-dark-800 dark:text-white mb-1 transition-colors duration-200'>
                    Value Score
                  </h4>
                  <p className='text-dark-700 dark:text-dark-400 text-sm mb-2 transition-colors duration-200'>
                    The Value Score combines the product's quality rating and
                    price into a single metric, helping you find the best value
                    for your money.
                  </p>
                </div>
              </div>
              <div className='flex flex-wrap gap-2 mt-3'>
                <span className='inline-flex px-2 py-1 rounded-md bg-gradient-to-br from-green-500 to-green-700 text-white text-xs font-medium'>
                  7+ = Excellent Value
                </span>
                <span className='inline-flex px-2 py-1 rounded-md bg-gradient-to-br from-blue-500 to-blue-700 text-white text-xs font-medium'>
                  5+ = Good Value
                </span>
                <span className='inline-flex px-2 py-1 rounded-md bg-gradient-to-br from-yellow-500 to-yellow-700 text-white text-xs font-medium'>
                  3+ = Fair Value
                </span>
                <span className='inline-flex px-2 py-1 rounded-md bg-gradient-to-br from-red-500 to-red-700 text-white text-xs font-medium'>
                  &lt;3 = Poor Value
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
