import { useState } from 'react';
import Button from '../components/ui/Button';
import Header from '../components/Header';
// import AnimatedEye from '../components/AnimatedEye';
import circuit from '../../public/circuit.png';
import AnimatedEye from '@/components/AnimatedEye';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement login logic
    console.log('Login attempt with:', { email, password });
  };

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-dark-950 text-dark-900 dark:text-white transition-colors duration-200'>
      <Header />
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
        <div className='bg-white dark:bg-dark-800 backdrop-blur-sm border border-gray-200/50 dark:border-dark-800/50 rounded-lg shadow-sm dark:shadow-none transition-all duration-300'>
          <div className='flex flex-col lg:flex-row'>
            {/* Left side - Hero section */}
            <div className='hidden lg:flex lg:w-1/2 relative bg-gray-100 dark:bg-dark-900/20 items-center justify-center p-12 rounded-l-lg transition-colors duration-200'>
              {/* Circuit background */}
              <img
                src={circuit}
                alt='Circuit board'
                className='absolute inset-0 w-full h-full object-cover opacity-30 dark:opacity-20'
              />
              {/* Eye overlay */}
              <div className='relative z-10'>
                <AnimatedEye />
              </div>
            </div>

            {/* Right side - Login form */}
            <div className='w-full lg:w-1/2 flex items-center justify-center p-8'>
              <div className='w-full max-w-md space-y-8'>
                <div>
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
                        className='block text-sm font-medium text-dark-900 dark:text-white transition-colors duration-200'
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
                        className='mt-1 block w-full rounded-md border border-gray-200 dark:border-dark-800 bg-white dark:bg-dark-950 px-3 py-2 text-dark-900 dark:text-white shadow-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors duration-200'
                        placeholder='you@example.com'
                      />
                    </div>

                    <div>
                      <label
                        htmlFor='password'
                        className='block text-sm font-medium text-dark-900 dark:text-white transition-colors duration-200'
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
                        className='mt-1 block w-full rounded-md border border-gray-200 dark:border-dark-800 bg-white dark:bg-dark-950 px-3 py-2 text-dark-900 dark:text-white shadow-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors duration-200'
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
                    className='w-full bg-gradient-to-r from-purple-700/70 to-orange-600/70 hover:from-purple-800/70 hover:to-orange-700/70'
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
