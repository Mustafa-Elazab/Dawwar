import { useQuery } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ApiRequest } from '@modules/core';
import type { UseQueryOptions } from '@tanstack/react-query';
import { Business } from '../types';
import fakerCustomer from '../fakers/fakerCustomer';
import queryCustomer from '../services/queryCustomer';

const useGetBusinessByIdApi = (
  businessId: string,
  options?: Omit<UseQueryOptions<Business>, 'queryFn' | 'queryKey'>,
) =>
  useQuery<Business>({
    queryFn: () => {
      const request: ApiRequest<any, string> = { pathVar: businessId };
      return Config.USE_FAKE_API === 'true'
        ? fakerCustomer.getBusinessById(request)
        : queryCustomer.getBusinessById(request);
    },
    queryKey: ['customer', 'business', businessId],
    enabled: !!businessId,
    ...(options ?? {}),
  });

export default useGetBusinessByIdApi;


