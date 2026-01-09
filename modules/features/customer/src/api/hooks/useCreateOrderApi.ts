import { useMutation } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ServerError, ApiRequest } from '@modules/core';
import type { CreateOrderResponse, CreateOrderBody } from '../types';
import fakerCustomer from '../fakers/fakerCustomer';
import queryCustomer from '../services/queryCustomer';
import type { UseMutationOptions } from '@tanstack/react-query';

const useCreateOrderApi = (
  options?: Omit<
    UseMutationOptions<CreateOrderResponse, ServerError, ApiRequest<CreateOrderBody>>,
    'mutationFn'
  >,
) =>
  useMutation<CreateOrderResponse, ServerError, ApiRequest<CreateOrderBody>>({
    mutationFn: request =>
      Config.USE_FAKE_API === 'true'
        ? fakerCustomer.createOrder(request)
        : queryCustomer.createOrder(request),
    ...(options ?? {}),
  });

export default useCreateOrderApi;


