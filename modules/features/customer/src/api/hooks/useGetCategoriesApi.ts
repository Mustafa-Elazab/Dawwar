import { useQuery } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { UseQueryOptions } from '@tanstack/react-query';
import { Category } from '../types';
import fakerCustomer from '../fakers/fakerCustomer';
import queryCustomer from '../services/queryCustomer';

const useGetCategoriesApi = (
  options?: Omit<UseQueryOptions<Category[]>, 'queryFn' | 'queryKey'>,
) =>
  useQuery<Category[]>({
    queryFn: () =>
      Config.USE_FAKE_API === 'true'
        ? fakerCustomer.getCategories()
        : queryCustomer.getCategories(),
    queryKey: ['customer', 'categories'],
    ...(options ?? {}),
  });

export default useGetCategoriesApi;


