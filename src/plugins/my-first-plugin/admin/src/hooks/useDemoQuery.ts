import { useSuspenseQuery } from '@tanstack/react-query';
import axios from 'axios';

const DEMO_QUERY_KEY = ['demo'];

const api = async () => {
  console.log('Fetching demo data...');
  const response = await axios.get('/my-first-plugin/is-ee');
  return response;
};

export const useDemoQuery = () => {
  return useSuspenseQuery({
    queryKey: DEMO_QUERY_KEY,
    queryFn: async () => {
      const { data } = await api();
      return data;
    },
  });
};
