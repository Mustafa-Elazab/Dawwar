export type DriverStatus = 'online' | 'offline' | 'busy';

export interface DriverLocation {
  latitude: number;
  longitude: number;
  timestamp: string;
}

export interface AvailableOrder {
  id: string;
  orderId: string;
  businessId: string;
  businessName: string;
  businessAddress: string;
  businessLocation: {
    latitude: number;
    longitude: number;
  };
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerLocation: {
    latitude: number;
    longitude: number;
  };
  deliveryFee: number;
  distance: number; // in km
  estimatedDeliveryTime: number; // in minutes
  expiresAt: string; // ISO date string
  itemsCount: number;
  specialInstructions?: string;
}

export interface ActiveDelivery {
  orderId: string;
  businessId: string;
  businessName: string;
  businessPhone?: string;
  businessAddress: string;
  businessLocation: {
    latitude: number;
    longitude: number;
  };
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerLocation: {
    latitude: number;
    longitude: number;
  };
  status: 'accepted' | 'picked_up' | 'on_the_way' | 'delivered';
  deliveryFee: number;
  distance: number;
  pickupOtp?: string;
  deliveryOtp?: string;
  itemsCount: number;
  specialInstructions?: string;
  acceptedAt: string;
  pickedUpAt?: string;
  deliveredAt?: string;
}

export interface DriverState {
  status: DriverStatus;
  location?: DriverLocation;
  activeDelivery?: ActiveDelivery;
  availableOrders: AvailableOrder[];
  todayEarnings: number;
  weeklyEarnings: number;
  monthlyEarnings: number;
  totalEarnings: number;
  availableBalance: number;
  rating: number;
  totalDeliveries: number;
}


