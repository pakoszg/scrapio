import { useState } from 'react';
import Button from '../components/ui/Button';
import ThemeToggle from '../components/ui/ThemeToggle';
import { Link } from 'react-router-dom';
import { ScrapioText } from '@/components/ui/ScrapioText';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement login logic
    console.log('Login attempt with:', { email, password });
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 dark:from-dark-950 dark:via-dark-900 dark:to-dark-850 text-dark-900 dark:text-white transition-colors duration-200 relative overflow-hidden'>
      {/* Decorative elements */}
      <div className='absolute top-0 left-0 w-full h-full opacity-30 dark:opacity-20 overflow-hidden'>
        <div className='absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-purple-500 dark:bg-purple-900 rounded-full filter blur-3xl'></div>
        <div className='absolute top-1/4 right-0 w-[25rem] h-[25rem] bg-orange-400 dark:bg-orange-800 rounded-full filter blur-3xl'></div>
        <div className='absolute bottom-0 left-1/3 w-[28rem] h-[28rem] bg-teal-400 dark:bg-dark-800 rounded-full filter blur-3xl'></div>
      </div>

      {/* Transparent Header */}
      <div className='sticky top-0 z-10 flex h-16 items-center justify-between px-4 bg-transparent transition-colors duration-200'>
        <div className='flex items-center gap-x-4'>
          <Link to='/' className='flex items-center'>
            <ScrapioText />
          </Link>
        </div>
        <ThemeToggle />
      </div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col items-center justify-start min-h-[calc(100vh-64px)] relative z-10'>
        <div className='text-center mb-8'>
          {/* <ScrapioText size='text-5xl' /> */}
          <h1 className='text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-2'>
            COMPARE{' '}
            <span className='bg-gradient-to-r from-purple-600 via-purple-500 to-orange-500 bg-clip-text text-transparent'>
              MACBOOK
            </span>{' '}
            PRICES.
          </h1>
          <h1 className='text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-2'>
            BUY WITH CONFIDENCE.
          </h1>
        </div>
        <div className='flex flex-col items-center max-w-md w-full'>
          <div className='bg-white/80 dark:bg-dark-800/80 backdrop-blur-md border border-gray-300/70 dark:border-dark-800/50 rounded-lg shadow-xl dark:shadow-dark-900/30 transition-all duration-300 w-full'>
            {/* Login form */}
            <div className='w-full flex items-center justify-center p-8'>
              <div className='w-full space-y-8'>
                <div className='text-center'>
                  <h2 className='text-3xl font-bold text-dark-900 dark:text-white transition-colors duration-200'>
                    Sign in
                  </h2>
                  <p className='mt-2 text-sm text-dark-700 dark:text-gray-300 transition-colors duration-200'>
                    Enter your credentials to access your account
                  </p>
                </div>

                <form onSubmit={handleSubmit} className='mt-8 space-y-6'>
                  <div className='space-y-4'>
                    <div>
                      <label
                        htmlFor='email'
                        className='block text-sm font-medium text-dark-900 dark:text-white transition-colors duration-200 text-center'
                      >
                        Email address
                      </label>
                      <input
                        id='email'
                        name='email'
                        type='email'
                        autoComplete='email'
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className='mt-1 block w-full rounded-md border border-gray-300 dark:border-dark-800 bg-white/90 dark:bg-dark-950/90 px-3 py-2 text-dark-900 dark:text-white shadow-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors duration-200 text-center'
                        placeholder='you@example.com'
                      />
                    </div>

                    <div>
                      <label
                        htmlFor='password'
                        className='block text-sm font-medium text-dark-900 dark:text-white transition-colors duration-200 text-center'
                      >
                        Password
                      </label>
                      <input
                        id='password'
                        name='password'
                        type='password'
                        autoComplete='current-password'
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className='mt-1 block w-full rounded-md border border-gray-300 dark:border-dark-800 bg-white/90 dark:bg-dark-950/90 px-3 py-2 text-dark-900 dark:text-white shadow-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors duration-200 text-center'
                        placeholder='••••••••'
                      />
                    </div>
                  </div>

                  <div className='flex items-center justify-between'>
                    <div className='flex items-center'>
                      <input
                        id='remember-me'
                        name='remember-me'
                        type='checkbox'
                        className='h-4 w-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500'
                      />
                      <label
                        htmlFor='remember-me'
                        className='ml-2 block text-sm text-dark-700 dark:text-gray-300 transition-colors duration-200'
                      >
                        Remember me
                      </label>
                    </div>

                    <div className='text-sm'>
                      <a
                        href='#'
                        className='font-medium text-purple-600 hover:text-purple-500 dark:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200'
                      >
                        Forgot your password?
                      </a>
                    </div>
                  </div>

                  <Button
                    type='submit'
                    className='w-full bg-gradient-to-r from-purple-700/80 to-orange-600/80 hover:from-purple-800/80 hover:to-orange-700/80'
                  >
                    Sign in
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
