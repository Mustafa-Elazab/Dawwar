import type { UserTypeOption } from '../screens/UserTypeScreen/types';

export interface AuthState {
  phoneNumber?: string;
  isOtpVerified?: boolean;
  userType?: UserTypeOption;
  accessToken?: string;
  refreshToken?: string;
}
