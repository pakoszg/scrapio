export const ScrapioText = ({ size = 'text-xl' }: { size?: string }) => {
  return (
    <h2 className={`${size} font-bold`}>
      <span className='text-dark-900 dark:text-white transition-colors duration-200'>
        Scrap
      </span>
      <span className='bg-gradient-to-r from-purple-600 via-purple-500 to-orange-500 bg-clip-text text-transparent'>
        io
      </span>
    </h2>
  );
};
