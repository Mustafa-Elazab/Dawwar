export interface FormValues {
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


