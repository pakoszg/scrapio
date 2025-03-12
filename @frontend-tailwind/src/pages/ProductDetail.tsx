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
} from '@heroicons/react/24/outline';
import { useState } from 'react';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = dummyProducts.find((p) => p.id === Number(id));
  const [addedToWishlist, setAddedToWishlist] = useState(false);

  if (!product) {
    return (
      <div className='text-center py-16 px-4'>
        <div className='max-w-md mx-auto'>
          <h2 className='text-2xl font-bold text-dark-900 dark:text-white mb-4 transition-colors duration-200'>
            Product not found
          </h2>
          <p className='text-dark-700 dark:text-dark-400 mb-8 transition-colors duration-200'>
            The MacBook you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to='/'
            className='inline-flex items-center text-dark-900 dark:text-white hover:text-purple-700 dark:hover:text-purple-400 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-800 focus:ring-offset-2 focus:ring-offset-gray-50 dark:focus:ring-offset-dark-950 rounded-md px-2 py-1'
            aria-label='Return to all MacBooks'
          >
            <ArrowLeftIcon className='h-5 w-5 mr-2' />
            Back to All MacBooks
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

  // Get condition badge color
  const getConditionColor = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'like new':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 transition-colors duration-200';
      case 'excellent':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 transition-colors duration-200';
      case 'very good':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 transition-colors duration-200';
      case 'good':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 transition-colors duration-200';
      case 'fair':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 transition-colors duration-200';
      case 'refurbished':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-orange-400 transition-colors duration-200';
      default:
        return 'bg-gray-200 dark:bg-dark-700 text-dark-700 dark:text-dark-300 transition-colors duration-200';
    }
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
      icon: null,
    },
    {
      name: 'Release Year',
      value: product.specs.releaseYear.toString(),
      icon: null,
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
            {/* Status badge positioned over image */}
            <div className='absolute top-4 left-4 flex gap-2'>
              <span
                className={`text-sm px-3 py-1 rounded-full font-medium transition-colors duration-200 ${
                  product.status === 'active'
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                    : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400'
                }`}
              >
                {product.status}
              </span>
              <span
                className={`text-sm px-3 py-1 rounded-full font-medium ${getConditionColor(
                  product.condition
                )}`}
              >
                {product.condition}
              </span>
            </div>
          </div>

          {/* Product Info with improved hierarchy and spacing */}
          <div className='p-8'>
            <div className='mb-1'>
              <span className='text-dark-600 dark:text-dark-400 text-sm transition-colors duration-200'>
                Released: {product.specs.releaseYear}
              </span>
            </div>

            <h1 className='text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-3 transition-colors duration-200'>
              {product.title}
            </h1>

            <div className='flex items-center mb-6'>
              <span className='text-3xl font-bold bg-gradient-to-r from-purple-800 to-orange-800 bg-clip-text text-transparent'>
                ${product.price}
              </span>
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
                aria-label='Visit website to purchase this MacBook'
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
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                {specsList.map((spec) => (
                  <div key={spec.name} className='flex items-start'>
                    {spec.icon && (
                      <div className='mt-0.5 mr-3 text-gray-500 dark:text-dark-500 transition-colors duration-200'>
                        <spec.icon className='h-5 w-5' />
                      </div>
                    )}
                    <div>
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

            {/* Tags with improved visual design */}
            <div className='border-t border-gray-200 dark:border-dark-700 pt-6 transition-colors duration-200'>
              <h3 className='text-sm font-medium text-dark-600 dark:text-dark-400 mb-3 transition-colors duration-200'>
                Tags
              </h3>
              <div className='flex flex-wrap gap-2'>
                {product.tags.map((tag, index) => (
                  <span
                    key={index}
                    className='bg-gray-200 dark:bg-dark-700 text-dark-700 dark:text-dark-300 px-3 py-1.5 rounded-full text-sm hover:bg-gray-300 dark:hover:bg-dark-600 transition-colors duration-200'
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
