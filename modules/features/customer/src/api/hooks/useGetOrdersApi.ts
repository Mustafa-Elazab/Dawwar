import { useQuery } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ApiRequest } from '@modules/core';
import type { UseQueryOptions } from '@tanstack/react-query';
import { Order } from '../types';
import fakerCustomer from '../fakers/fakerCustomer';
import queryCustomer from '../services/queryCustomer';

interface GetOrdersParams {
  status?: string;
  limit?: number;
}

const useGetOrdersApi = (
  params?: GetOrdersParams,
  options?: Omit<UseQueryOptions<Order[]>, 'queryFn' | 'queryKey'>,
) =>
  useQuery<Order[]>({
    queryFn: () => {
      const request: ApiRequest = { params };
      return Config.USE_FAKE_API === 'true'
        ? fakerCustomer.getOrders(request)
        : queryCustomer.getOrders(request);
    },
    queryKey: ['customer', 'orders', params?.status],
    ...(options ?? {}),
  });

export default useGetOrdersApi;


