import { useParams, Link } from 'react-router-dom';
import { dummyRecords } from '../data/dummyData';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

const RecordDetail = () => {
  const { id } = useParams<{ id: string }>();
  const record = dummyRecords.find((r) => r.id === Number(id));

  if (!record) {
    return (
      <div className='text-center py-12'>
        <h2 className='text-2xl font-bold text-white mb-4'>Record not found</h2>
        <p className='text-dark-400 mb-6'>
          The record you're looking for doesn't exist or has been removed.
        </p>
        <Link to='/' className='btn btn-primary'>
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className='mb-6'>
        <Link
          to='/'
          className='inline-flex items-center text-primary-400 hover:text-primary-300'
        >
          <ArrowLeftIcon className='h-4 w-4 mr-1' />
          Back to Dashboard
        </Link>
      </div>

      <div className='bg-dark-800 rounded-xl shadow-custom p-4'>
        <div className='flex items-center justify-between mb-6'>
          <h1 className='text-2xl font-bold text-white'>{record.title}</h1>
          <span
            className={`text-sm px-3 py-1 rounded-full ${
              record.status === 'active'
                ? 'bg-green-900/20 text-green-500'
                : 'bg-red-900/20 text-red-500'
            }`}
          >
            {record.status}
          </span>
        </div>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-2 mb-8'>
          <div>
            <h3 className='text-sm font-medium text-dark-400 mb-1'>ID</h3>
            <p className='text-white'>{record.id}</p>
          </div>
          <div>
            <h3 className='text-sm font-medium text-dark-400 mb-1'>
              Created At
            </h3>
            <p className='text-white'>
              {new Date(record.createdAt).toLocaleString()}
            </p>
          </div>
          <div>
            <h3 className='text-sm font-medium text-dark-400 mb-1'>Category</h3>
            <p className='text-white'>{record.category}</p>
          </div>
          <div>
            <h3 className='text-sm font-medium text-dark-400 mb-1'>Priority</h3>
            <div className='flex items-center'>
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`h-5 w-5 ${
                    star <= record.priority
                      ? 'text-yellow-500'
                      : 'text-dark-600'
                  }`}
                  fill='currentColor'
                  viewBox='0 0 20 20'
                >
                  <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                </svg>
              ))}
            </div>
          </div>
        </div>

        <div className='mb-8'>
          <h3 className='text-sm font-medium text-dark-400 mb-2'>
            Description
          </h3>
          <p className='text-white whitespace-pre-line'>{record.description}</p>
        </div>

        <div className='mb-8'>
          <h3 className='text-sm font-medium text-dark-400 mb-2'>Tags</h3>
          <div className='flex flex-wrap gap-2'>
            {record.tags.map((tag, index) => (
              <span
                key={index}
                className='bg-dark-700 text-white px-3 py-1 rounded-full text-sm'
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className='border-t border-dark-700 pt-6 flex justify-end space-x-4'>
          <button className='btn btn-secondary'>Delete</button>
          <button className='btn btn-primary'>Edit</button>
        </div>
      </div>
    </div>
  );
};

export default RecordDetail;
