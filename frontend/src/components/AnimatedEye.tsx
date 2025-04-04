import { useState, useEffect } from 'react';

export default function AnimatedEye() {
  const [pupilPosition, setPupilPosition] = useState({ x: 12, y: 12 });

  // Function to generate pupil movement pattern
  useEffect(() => {
    const positions = [
      { x: 12, y: 10 }, // Look up
      { x: 12, y: 14 }, // Look down
      { x: 12, y: 12 }, // Center
      { x: 9, y: 12 }, // Look left
      { x: 15, y: 12 }, // Look right
      { x: 12, y: 12 }, // Back to center
    ];

    let currentIndex = 0;

    const movePupil = () => {
      // Move to next position in sequence
      setPupilPosition({
        x: positions[currentIndex].x,
        y: positions[currentIndex].y,
      });

      // Move to next position in sequence
      currentIndex = (currentIndex + 1) % positions.length;

      // Schedule next movement after 1.5 seconds
      setTimeout(movePupil, 1500);
    };

    // Start the animation loop
    movePupil();

    // Cleanup function
    return () => {
      // No need to clean up timeouts as they will be cleared when component unmounts
    };
  }, []);

  return (
    <div className='w-48 h-48 relative'>
      {/* SVG container */}
      <div className='w-full h-full p-8'>
        <svg
          viewBox='0 0 24 24'
          fill='none'
          className='w-full h-full'
          stroke='#666666'
          strokeWidth='1.5'
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          <path
            d='M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z'
            className='dark:stroke-gray-400'
          />
          <circle
            cx={pupilPosition.x}
            cy={pupilPosition.y}
            r='3'
            className='transition-all duration-700 ease-in-out fill-purple-600 stroke-purple-600 dark:fill-purple-500 dark:stroke-purple-500'
          />
        </svg>
      </div>
    </div>
  );
}
