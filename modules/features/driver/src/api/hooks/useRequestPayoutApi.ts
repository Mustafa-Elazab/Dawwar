import { useMutation } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ServerError, ApiRequest } from '@modules/core';
import type { RequestPayoutBody, RequestPayoutResponse } from '../types';
import fakerDriver from '../fakers/fakerDriver';
import queryDriver from '../services/queryDriver';
import type { UseMutationOptions } from '@tanstack/react-query';

const useRequestPayoutApi = (
  options?: Omit<
    UseMutationOptions<RequestPayoutResponse, ServerError, ApiRequest<RequestPayoutBody>>,
    'mutationFn'
  >,
) =>
  useMutation<RequestPayoutResponse, ServerError, ApiRequest<RequestPayoutBody>>({
    mutationFn: request =>
      Config.USE_FAKE_API === 'true'
        ? fakerDriver.requestPayout(request)
        : queryDriver.requestPayout(request),
    ...(options ?? {}),
  });

export default useRequestPayoutApi;


