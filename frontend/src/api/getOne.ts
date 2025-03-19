export const useGetOne = async (id: string) => {
  const response = await fetch(`http://localhost:9999/listings/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const data = await response.json();
  return data;
};
