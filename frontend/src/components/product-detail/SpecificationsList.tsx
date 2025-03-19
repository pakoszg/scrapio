import {
  CpuChipIcon,
  ComputerDesktopIcon,
  DeviceTabletIcon,
  CubeIcon,
  TagIcon,
  PaintBrushIcon,
  CalendarDaysIcon,
} from '@heroicons/react/24/outline';
import { useProductDetail } from './ProductDetailContext';

const SpecificationsList = () => {
  const { product } = useProductDetail();

  if (!product) return null;

  // Format specs with icons for better visual hierarchy
  const specsList = [
    {
      name: 'Processor',
      value: product?.specs?.processor,
      icon: CpuChipIcon,
    },
    {
      name: 'RAM',
      value: product?.specs?.ram,
      icon: ComputerDesktopIcon,
    },
    {
      name: 'Storage',
      value: product?.specs?.storage,
      icon: CubeIcon,
    },
    {
      name: 'Screen Size',
      value: product?.specs?.screen_size,
      icon: DeviceTabletIcon,
    },
    {
      name: 'Color',
      value: product?.specs?.color,
      icon: PaintBrushIcon,
    },
    {
      name: 'Release Year',
      value: product?.specs?.release_year?.toString() || '',
      icon: CalendarDaysIcon,
    },
    {
      name: 'Condition',
      value: product?.specs?.condition,
      icon: TagIcon,
    },
  ];

  return (
    <div className='border-t border-gray-200 dark:border-dark-700 pt-6 mb-6 transition-colors duration-200'>
      <h2 className='text-lg font-semibold text-dark-900 dark:text-white mb-4 transition-colors duration-200'>
        Specifications
      </h2>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5'>
        {specsList.map((spec) => (
          <SpecItem key={spec.name} spec={spec} />
        ))}
      </div>
    </div>
  );
};

const SpecItem = ({
  spec,
}: {
  spec: { name: string; value: string | null; icon: React.ElementType };
}) => {
  const { name, value, icon: Icon } = spec;

  return (
    <div className='flex items-start group'>
      {Icon && (
        <div className='mt-0.5 mr-3 text-gray-500 dark:text-dark-500 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200 w-5 flex-shrink-0'>
          <Icon className='h-5 w-5' />
        </div>
      )}
      <div className='flex-1 min-w-0'>
        <h3 className='text-sm font-medium text-dark-600 dark:text-dark-400 mb-1 transition-colors duration-200'>
          {name}
        </h3>
        <p className='text-dark-900 dark:text-white font-medium transition-colors duration-200'>
          {value || 'Not found'}
        </p>
      </div>
    </div>
  );
};

export default SpecificationsList;
