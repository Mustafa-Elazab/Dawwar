import { faker } from '@faker-js/faker';
import { type ApiRequest } from '@modules/core';
import { fakerUser } from '@modules/features-profile';
import { randomIntFromInterval } from '@modules/utils';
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

const getLogMessage = (message: string) => `## fakers::fakerAuth:: ${message}`;

const fakerAuth = {
  login: (request: ApiRequest<LoginBody>): Promise<LoginResponse> => {
    console.info(getLogMessage('login'), request);

    return new Promise(async res => {
      const user = await fakerUser.getUserDetails();
      res({ user, token: faker.internet.jwt() });
    });
  },
  logout: (): Promise<LogoutResponse> => {
    console.info(getLogMessage('logout'));

    return new Promise(res =>
      setTimeout(
        () => {
          res({ message: 'Logout successfully' });
        },
        randomIntFromInterval(100, 1000),
      ),
    );
  },
  sendOtp: (request: ApiRequest<SendOtpBody>): Promise<SendOtpResponse> => {
    console.info(getLogMessage('sendOtp'), request);

    return new Promise(res =>
      setTimeout(
        () => {
          res({
            phoneNumber: request.body.phoneNumber,
            message: 'OTP sent successfully',
          });
        },
        randomIntFromInterval(500, 1500),
      ),
    );
  },
  verifyOtp: (
    request: ApiRequest<VerifyOtpBody>,
  ): Promise<VerifyOtpResponse> => {
    console.info(getLogMessage('verifyOtp'), request);

    // Mock: Accept any 6-digit OTP
    const isValid = /^\d{6}$/.test(request.body.otp);

    return new Promise(res =>
      setTimeout(
        () => {
          res({
            phoneNumber: request.body.phoneNumber,
            isVerified: isValid,
            message: isValid
              ? 'OTP verified successfully'
              : 'Invalid OTP code',
          });
        },
        randomIntFromInterval(500, 1500),
      ),
    );
  },
  register: (request: ApiRequest<RegisterBody>): Promise<RegisterResponse> => {
    console.info(getLogMessage('register'), request);
    console.info(getLogMessage('register body'), request.body);

    return new Promise(async (res, rej) => {
      try {
        // Validate required fields
        if (!request.body.phoneNumber || !request.body.userType || !request.body.name) {
          setTimeout(
            () => {
              rej(new Error('Missing required fields: phoneNumber, userType, or name'));
            },
            randomIntFromInterval(300, 600),
          );
          return;
        }

        const user = await fakerUser.getUserDetails();
        setTimeout(
          () => {
            res({
              user: {
                id: user.id || faker.number.int({ min: 1, max: 1000000 }),
                phone: request.body.phoneNumber, // Map phoneNumber to phone to match User type
                name: request.body.name,
                email: request.body.email || user.email,
                userType: request.body.userType,
              },
              accessToken: faker.internet.jwt(),
              refreshToken: faker.internet.jwt(),
            });
          },
          randomIntFromInterval(800, 2000),
        );
      } catch (error) {
        setTimeout(
          () => {
            rej(error instanceof Error ? error : new Error(String(error)));
          },
          randomIntFromInterval(300, 600),
        );
      }
    });
  },
  refreshToken: (
    request: ApiRequest<RefreshTokenBody>,
  ): Promise<RefreshTokenResponse> => {
    console.info(getLogMessage('refreshToken'), request);

    return new Promise(res =>
      setTimeout(
        () => {
          res({
            accessToken: faker.internet.jwt(),
            refreshToken: faker.internet.jwt(),
          });
        },
        randomIntFromInterval(300, 800),
      ),
    );
  },
};

export default fakerAuth;
