import { useInfiniteQuery } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ApiRequest } from '@modules/core';
import type { UseInfiniteQueryOptions } from '@tanstack/react-query';
import { Business } from '../types';
import fakerCustomer from '../fakers/fakerCustomer';
import queryCustomer from '../services/queryCustomer';

interface GetBusinessesParams {
  category?: string;
  search?: string;
  limit?: number;
}

const useGetBusinessesApi = (
  params?: GetBusinessesParams,
  options?: Omit<
    UseInfiniteQueryOptions<Business[], Error, Business[], Business[], string[]>,
    'queryFn' | 'queryKey'
  >,
) =>
  useInfiniteQuery<Business[]>({
    queryFn: async ({ pageParam = 1 }) => {
      const request: ApiRequest = {
        params: {
          ...params,
          page: pageParam,
          limit: params?.limit || 20,
        },
      };
      return Config.USE_FAKE_API === 'true'
        ? fakerCustomer.getBusinesses(request)
        : queryCustomer.getBusinesses(request);
    },
    queryKey: ['customer', 'businesses', params?.category, params?.search],
    getNextPageParam: (lastPage, allPages) => {
      // Simple pagination - in production, use API response metadata
      if (lastPage.length < (params?.limit || 20)) {
        return undefined;
      }
      return allPages.length + 1;
    },
    initialPageParam: 1,
    ...(options ?? {}),
  });

export default useGetBusinessesApi;


