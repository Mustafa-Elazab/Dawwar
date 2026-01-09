import type { User } from '@modules/core';

export interface RegisterResponse {
  user: User & {
    userType: 'customer' | 'driver' | 'business_owner';
  };
  accessToken: string;
  refreshToken: string;
}

export default RegisterResponse;


