import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  Bars3Icon,
  XMarkIcon,
  ComputerDesktopIcon,
} from '@heroicons/react/24/outline';
import { useState } from 'react';
import ThemeToggle from '../components/ThemeToggle';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navigation = [
    { name: 'All MacBooks', href: '/', icon: ComputerDesktopIcon },
    { name: 'MacBook Pro', href: '/macbook-pro', icon: ComputerDesktopIcon },
    { name: 'MacBook Air', href: '/macbook-air', icon: ComputerDesktopIcon },
  ];

  return (
    <div className='min-h-screen bg-white dark:bg-dark-950 text-dark-900 dark:text-white transition-colors duration-200'>
      {/* Mobile sidebar */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${
          sidebarOpen ? 'block' : 'hidden'
        }`}
      >
        <div
          className='fixed inset-0 bg-gray-100/90 dark:bg-dark-950/90 transition-colors duration-200'
          onClick={() => setSidebarOpen(false)}
        ></div>
        <div className='fixed inset-y-0 left-0 w-64 bg-white dark:bg-dark-950 p-4 border-r border-gray-200 dark:border-dark-800 transition-colors duration-200'>
          <div className='flex items-center justify-between'>
            <h2 className='text-xl font-bold bg-gradient-to-r from-purple-600 via-purple-500 to-orange-500 bg-clip-text text-transparent'>
              <span className='text-dark-900 dark:text-white transition-colors duration-200'>
                Mac
              </span>
              Book Store
            </h2>
            <div className='flex items-center space-x-2'>
              <ThemeToggle />
              <button
                onClick={() => setSidebarOpen(false)}
                className='rounded-md p-1 hover:bg-gray-200 dark:hover:bg-dark-900/50 transition-colors duration-200'
              >
                <XMarkIcon className='h-6 w-6 text-dark-900 dark:text-white transition-colors duration-200' />
              </button>
            </div>
          </div>
          <nav className='mt-8 space-y-2'>
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center rounded-lg px-3 py-2 text-base font-medium transition-colors duration-200 ${
                  isActive(item.href)
                    ? 'bg-gradient-to-r from-purple-700/70 to-orange-600/70 text-white'
                    : 'bg-gray-100 dark:bg-dark-900/20 text-dark-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-900/40 hover:text-dark-900 dark:hover:text-white'
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon className='h-5 w-5 mr-3 flex-shrink-0' />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Static sidebar for desktop */}
      <div className='hidden lg:fixed lg:inset-y-0 lg:z-10 lg:flex lg:w-64 lg:flex-col'>
        <div className='flex grow flex-col gap-y-5 overflow-y-auto bg-white dark:bg-dark-950 px-6 py-4 border-r border-gray-200 dark:border-dark-800 transition-colors duration-200'>
          <div className='flex items-center justify-between'>
            <h2 className='text-2xl font-bold bg-gradient-to-r from-purple-600 via-purple-500 to-orange-500 bg-clip-text text-transparent'>
              <span className='text-dark-900 dark:text-white transition-colors duration-200'>
                Mac
              </span>
              Book Store
            </h2>
          </div>
          <nav className='flex flex-1 flex-col mt-8'>
            <ul className='flex flex-1 flex-col gap-y-2'>
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`flex items-center rounded-lg px-3 py-2 text-base font-medium transition-colors duration-200 ${
                      isActive(item.href)
                        ? 'bg-gradient-to-r from-purple-700/70 to-orange-600/70 text-white'
                        : 'bg-gray-100 dark:bg-dark-900/20 text-dark-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-900/40 hover:text-dark-900 dark:hover:text-white'
                    }`}
                  >
                    <item.icon className='h-5 w-5 mr-3 flex-shrink-0' />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className='lg:pl-64'>
        <div className='sticky top-0 z-10 flex h-16 items-center justify-between px-4 bg-white dark:bg-dark-950 border-b border-gray-200 dark:border-dark-800 transition-colors duration-200'>
          <div className='flex items-center gap-x-4'>
            <button
              type='button'
              className='lg:hidden text-dark-900 dark:text-white p-2 transition-colors duration-200'
              onClick={() => setSidebarOpen(true)}
            >
              <Bars3Icon className='h-6 w-6' />
            </button>
            <h2 className='text-xl font-bold bg-gradient-to-r from-purple-600 via-purple-500 to-orange-500 bg-clip-text text-transparent lg:hidden'>
              <span className='text-dark-900 dark:text-white transition-colors duration-200'>
                Mac
              </span>
              Book Store
            </h2>
          </div>
          <ThemeToggle />
        </div>

        <main className='py-6 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-dark-950 min-h-[calc(100vh-4rem)] transition-colors duration-200'>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
