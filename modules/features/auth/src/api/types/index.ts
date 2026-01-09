export interface SendOtpBody {
  phoneNumber: string;
}

export interface SendOtpResponse {
  phoneNumber: string;
  message: string;
}

export interface VerifyOtpBody {
  phoneNumber: string;
  otp: string;
}

export interface VerifyOtpResponse {
  phoneNumber: string;
  isVerified: boolean;
  message: string;
}

export interface RegisterBody {
  phoneNumber: string;
  userType: 'customer' | 'driver' | 'business_owner';
  name: string;
  email?: string;
  // Customer specific
  address?: string;
  // Driver specific
  licenseNumber?: string;
  vehicleType?: string;
  // Business Owner specific
  businessName?: string;
  businessType?: string;
  taxId?: string;
}

export interface RegisterResponse {
  user: {
    id: number;
    phoneNumber: string;
    name: string;
    email?: string;
    userType: 'customer' | 'driver' | 'business_owner';
  };
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenBody {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}


