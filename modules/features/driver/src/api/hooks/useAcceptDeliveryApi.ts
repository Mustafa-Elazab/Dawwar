import { useMutation } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ServerError, ApiRequest } from '@modules/core';
import type { AcceptDeliveryBody, AcceptDeliveryResponse } from '../types';
import fakerDriver from '../fakers/fakerDriver';
import queryDriver from '../services/queryDriver';
import type { UseMutationOptions } from '@tanstack/react-query';

const useAcceptDeliveryApi = (
  options?: Omit<
    UseMutationOptions<AcceptDeliveryResponse, ServerError, ApiRequest<AcceptDeliveryBody>>,
    'mutationFn'
  >,
) =>
  useMutation<AcceptDeliveryResponse, ServerError, ApiRequest<AcceptDeliveryBody>>({
    mutationFn: request =>
      Config.USE_FAKE_API === 'true'
        ? fakerDriver.acceptDelivery(request)
        : queryDriver.acceptDelivery(request),
    ...(options ?? {}),
  });

export default useAcceptDeliveryApi;


