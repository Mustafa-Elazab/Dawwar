import { useMutation } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ServerError, ApiRequest } from '@modules/core';
import type {
  RegisterResponse,
  RegisterBody,
} from '@modules/features-auth';
import { fakerAuth, queryAuth } from '@modules/features-auth';
import type { UseMutationOptions } from '@tanstack/react-query';

const useRegisterApi = (
  options?: Omit<
    UseMutationOptions<
      RegisterResponse,
      ServerError,
      ApiRequest<RegisterBody>
    >,
    'mutationFn'
  >,
) =>
  useMutation<RegisterResponse, ServerError, ApiRequest<RegisterBody>>({
    mutationFn: request =>
      Config.USE_FAKE_API === 'true'
        ? fakerAuth.register(request)
        : queryAuth.register(request),
    ...(options ?? {}),
  });

export default useRegisterApi;


