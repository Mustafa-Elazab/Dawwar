import { httpClient } from '@modules/core';
import type { ApiRequest } from '@modules/core';
import type {
  LoginBody,
  LoginResponse,
  LogoutResponse,
  SendOtpBody,
  SendOtpResponse,
  VerifyOtpBody,
  VerifyOtpResponse,
  RegisterBody,
  RegisterResponse,
  RefreshTokenBody,
  RefreshTokenResponse,
} from '@modules/features-auth';

const queryAuth = {
  // TODO: Change params, endpoint, method, and response mapping based on API requirements.
  login: (request: ApiRequest<LoginBody>): Promise<LoginResponse> =>
    httpClient
      .post<LoginResponse>('/login', request.body)
      .then(response => response.data)
      .catch(error =>
        Promise.reject(
          error instanceof Error ? error : new Error(String(error)),
        ),
      ),
  // TODO: Change params, endpoint, method, and response mapping based on API requirements.
  logout: () =>
    httpClient
      .post<LogoutResponse>('/logout')
      .then(response => response.data)
      .catch(error =>
        Promise.reject(
          error instanceof Error ? error : new Error(String(error)),
        ),
      ),
  sendOtp: (request: ApiRequest<SendOtpBody>): Promise<SendOtpResponse> =>
    httpClient
      .post<SendOtpResponse>('/auth/send-otp', request.body)
      .then(response => response.data)
      .catch(error =>
        Promise.reject(
          error instanceof Error ? error : new Error(String(error)),
        ),
      ),
  verifyOtp: (request: ApiRequest<VerifyOtpBody>): Promise<VerifyOtpResponse> =>
    httpClient
      .post<VerifyOtpResponse>('/auth/verify-otp', request.body)
      .then(response => response.data)
      .catch(error =>
        Promise.reject(
          error instanceof Error ? error : new Error(String(error)),
        ),
      ),
  register: (request: ApiRequest<RegisterBody>): Promise<RegisterResponse> =>
    httpClient
      .post<RegisterResponse>('/auth/register', request.body)
      .then(response => response.data)
      .catch(error =>
        Promise.reject(
          error instanceof Error ? error : new Error(String(error)),
        ),
      ),
  refreshToken: (
    request: ApiRequest<RefreshTokenBody>,
  ): Promise<RefreshTokenResponse> =>
    httpClient
      .post<RefreshTokenResponse>('/auth/refresh-token', request.body)
      .then(response => response.data)
      .catch(error =>
        Promise.reject(
          error instanceof Error ? error : new Error(String(error)),
        ),
      ),
};

export default queryAuth;
