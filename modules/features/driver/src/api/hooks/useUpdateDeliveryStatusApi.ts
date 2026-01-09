import { useMutation } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ServerError, ApiRequest } from '@modules/core';
import type { UpdateDeliveryStatusBody, UpdateDeliveryStatusResponse } from '../types';
import fakerDriver from '../fakers/fakerDriver';
import queryDriver from '../services/queryDriver';
import type { UseMutationOptions } from '@tanstack/react-query';

const useUpdateDeliveryStatusApi = (
  options?: Omit<
    UseMutationOptions<UpdateDeliveryStatusResponse, ServerError, ApiRequest<UpdateDeliveryStatusBody>>,
    'mutationFn'
  >,
) =>
  useMutation<UpdateDeliveryStatusResponse, ServerError, ApiRequest<UpdateDeliveryStatusBody>>({
    mutationFn: request =>
      Config.USE_FAKE_API === 'true'
        ? fakerDriver.updateDeliveryStatus(request)
        : queryDriver.updateDeliveryStatus(request),
    ...(options ?? {}),
  });

export default useUpdateDeliveryStatusApi;


