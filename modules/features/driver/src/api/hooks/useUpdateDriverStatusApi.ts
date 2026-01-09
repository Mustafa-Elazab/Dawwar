import { useMutation } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ServerError, ApiRequest } from '@modules/core';
import type { UpdateDriverStatusBody } from '../types';
import fakerDriver from '../fakers/fakerDriver';
import queryDriver from '../services/queryDriver';
import type { UseMutationOptions } from '@tanstack/react-query';

const useUpdateDriverStatusApi = (
  options?: Omit<
    UseMutationOptions<{ success: boolean }, ServerError, ApiRequest<UpdateDriverStatusBody>>,
    'mutationFn'
  >,
) =>
  useMutation<{ success: boolean }, ServerError, ApiRequest<UpdateDriverStatusBody>>({
    mutationFn: request =>
      Config.USE_FAKE_API === 'true'
        ? fakerDriver.updateStatus(request)
        : queryDriver.updateStatus(request),
    ...(options ?? {}),
  });

export default useUpdateDriverStatusApi;


