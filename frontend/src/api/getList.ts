import { API_URL } from '@/consts';

export const useGetList = async () => {
  try {
    // Build query parameters
    const params = new URLSearchParams({
      offset: '0',
      limit: '10',
      orderBy: JSON.stringify({
        field: 'created_at',
        direction: 'desc',
      }),
    });

    const response = await fetch(`${API_URL}/listings?${params}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching listings:', error);
    throw error;
  }
};
