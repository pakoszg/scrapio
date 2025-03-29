// import { API_URL } from '@/consts';

export const useGetList = async () => {
  const response = await fetch(`https://api.pakoszg.com/listings`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      body: JSON.stringify({
        // filter: {},
        offset: 0,
        limit: 10,
        orderBy: {
          field: 'created_at',
          direction: 'desc',
        },
      }),
    },
  });
  const data = await response.json();
  return data;
};
