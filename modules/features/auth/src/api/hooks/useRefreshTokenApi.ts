import { useMutation } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ServerError, ApiRequest } from '@modules/core';
import type {
  RefreshTokenResponse,
  RefreshTokenBody,
} from '@modules/features-auth';
import { fakerAuth, queryAuth } from '@modules/features-auth';
import type { UseMutationOptions } from '@tanstack/react-query';

const useRefreshTokenApi = (
  options?: Omit<
    UseMutationOptions<
      RefreshTokenResponse,
      ServerError,
      ApiRequest<RefreshTokenBody>
    >,
    'mutationFn'
  >,
) =>
  useMutation<
    RefreshTokenResponse,
    ServerError,
    ApiRequest<RefreshTokenBody>
  >({
    mutationFn: request =>
      Config.USE_FAKE_API === 'true'
        ? fakerAuth.refreshToken(request)
        : queryAuth.refreshToken(request),
    ...(options ?? {}),
  });

export default useRefreshTokenApi;


