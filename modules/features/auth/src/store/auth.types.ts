export type UserType = 'customer' | 'driver' | 'business_owner';

export interface AuthState {
  isAuthenticated: boolean;
  userType?: UserType;
  accessToken?: string;
  refreshToken?: string;
  phoneNumber?: string;
  isOtpVerified?: boolean;
}

