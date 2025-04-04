import ThemeToggle from './ui/ThemeToggle';
import { Link } from 'react-router-dom';
import { Bars3Icon } from '@heroicons/react/24/outline';

interface HeaderProps {
  showMobileMenu?: boolean;
  onMobileMenuClick?: () => void;
}

export default function Header({
  showMobileMenu,
  onMobileMenuClick,
}: HeaderProps) {
  return (
    <div className='sticky top-0 z-10 flex h-16 items-center justify-between px-4 bg-white dark:bg-dark-950 border-b border-gray-200 dark:border-dark-800 transition-colors duration-200'>
      <div className='flex items-center gap-x-4'>
        {showMobileMenu && (
          <button
            type='button'
            className='lg:hidden text-dark-900 dark:text-white p-2 transition-colors duration-200'
            onClick={onMobileMenuClick}
          >
            <Bars3Icon className='h-6 w-6' />
          </button>
        )}
        <Link to='/' className='flex items-center'>
          <h2 className='text-xl font-bold'>
            <span className='text-dark-900 dark:text-white transition-colors duration-200'>
              Scrap
            </span>
            <span className='bg-gradient-to-r from-purple-600 via-purple-500 to-orange-500 bg-clip-text text-transparent'>
              io
            </span>
          </h2>
        </Link>
      </div>
      <ThemeToggle />
    </div>
  );
}
