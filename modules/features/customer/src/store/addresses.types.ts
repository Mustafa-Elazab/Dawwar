export interface Address {
  id: string;
  label: string;
  address: string;
  latitude: number;
  longitude: number;
  buildingNumber?: string;
  floor?: string;
  apartment?: string;
  notes?: string;
  isDefault?: boolean;
}


