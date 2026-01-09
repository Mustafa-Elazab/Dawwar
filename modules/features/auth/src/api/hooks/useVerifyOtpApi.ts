import { useMutation } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ServerError, ApiRequest } from '@modules/core';
import type {
  VerifyOtpResponse,
  VerifyOtpBody,
} from '@modules/features-auth';
import { fakerAuth, queryAuth } from '@modules/features-auth';
import type { UseMutationOptions } from '@tanstack/react-query';

const useVerifyOtpApi = (
  options?: Omit<
    UseMutationOptions<
      VerifyOtpResponse,
      ServerError,
      ApiRequest<VerifyOtpBody>
    >,
    'mutationFn'
  >,
) =>
  useMutation<VerifyOtpResponse, ServerError, ApiRequest<VerifyOtpBody>>({
    mutationFn: request =>
      Config.USE_FAKE_API === 'true'
        ? fakerAuth.verifyOtp(request)
        : queryAuth.verifyOtp(request),
    ...(options ?? {}),
  });

export default useVerifyOtpApi;


