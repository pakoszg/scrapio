import { ScaleIcon } from '@heroicons/react/24/outline';

const ScoringSystem = () => {
  return (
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
            The Quality Score is calculated by comparing specs against the
            latest and strongest MacBooks. We map each component (processor,
            RAM, storage, etc.) to a weighted value based on current technology
            standards.
          </p>
        </div>
        <div>
          <h4 className='text-sm font-medium text-dark-800 dark:text-white mb-1 transition-colors duration-200'>
            Value Score
          </h4>
          <p className='text-dark-700 dark:text-dark-400 text-sm mb-2 transition-colors duration-200'>
            The Value Score combines the product's quality rating and price into
            a single metric, helping you find the best value for your money.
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
  );
};

export default ScoringSystem;
