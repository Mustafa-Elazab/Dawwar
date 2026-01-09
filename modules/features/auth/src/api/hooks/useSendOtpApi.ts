import { useMutation } from '@tanstack/react-query';
import { default as Config } from 'react-native-config';
import type { ServerError, ApiRequest } from '@modules/core';
import type {
  SendOtpResponse,
  SendOtpBody,
} from '@modules/features-auth';
import { fakerAuth, queryAuth } from '@modules/features-auth';
import type { UseMutationOptions } from '@tanstack/react-query';

const useSendOtpApi = (
  options?: Omit<
    UseMutationOptions<SendOtpResponse, ServerError, ApiRequest<SendOtpBody>>,
    'mutationFn'
  >,
) =>
  useMutation<SendOtpResponse, ServerError, ApiRequest<SendOtpBody>>({
    mutationFn: request =>
      Config.USE_FAKE_API === 'true'
        ? fakerAuth.sendOtp(request)
        : queryAuth.sendOtp(request),
    ...(options ?? {}),
  });

export default useSendOtpApi;


