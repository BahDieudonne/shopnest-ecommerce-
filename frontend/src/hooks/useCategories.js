import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';

export const useCategories = () =>
  useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await api.get('/categories');
      return data.categories;
    },
    staleTime: 5 * 60 * 1000
  });
