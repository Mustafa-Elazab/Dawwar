import { useQuery } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { GetPayoutsResponse } from '../types';
import fakerDriver from '../fakers/fakerDriver';
import queryDriver from '../services/queryDriver';
import type { UseQueryOptions } from '@tanstack/react-query';

const useGetPayoutsApi = (
  options?: Omit<UseQueryOptions<GetPayoutsResponse>, 'queryKey' | 'queryFn'>,
) =>
  useQuery<GetPayoutsResponse>({
    queryKey: ['driver', 'payouts'],
    queryFn: () =>
      Config.USE_FAKE_API === 'true' ? fakerDriver.getPayouts() : queryDriver.getPayouts(),
    ...(options ?? {}),
  });

export default useGetPayoutsApi;
