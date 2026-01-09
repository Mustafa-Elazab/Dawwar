// Driver API Types
export interface UpdateDriverStatusBody {
  status: 'online' | 'offline' | 'busy';
}

export interface UpdateDriverLocationBody {
  latitude: number;
  longitude: number;
}

export interface AcceptDeliveryBody {
  orderId: string;
}

export interface AcceptDeliveryResponse {
  success: boolean;
  message: string;
  delivery: {
    orderId: string;
    pickupOtp?: string;
    deliveryOtp?: string;
  };
}

export interface UpdateDeliveryStatusBody {
  orderId: string;
  status: 'picked_up' | 'on_the_way' | 'delivered';
  otp?: string; // For pickup/delivery confirmation
}

export interface UpdateDeliveryStatusResponse {
  success: boolean;
  message: string;
}

export interface RequestPayoutBody {
  amount: number;
}

export interface RequestPayoutResponse {
  success: boolean;
  message: string;
  payoutId: string;
}

export interface Payout {
  id: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  requestedAt: string;
  completedAt?: string;
  paymentMethod?: string;
  transactionId?: string;
}

export interface GetPayoutsResponse {
  payouts: Payout[];
  total: number;
}

export interface DriverEarnings {
  today: number;
  week: number;
  month: number;
  total: number;
  availableBalance: number;
}

export interface GetEarningsResponse {
  earnings: DriverEarnings;
  breakdown: Array<{
    id: string;
    orderId: string;
    date: string;
    amount: number;
  }>;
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
  distance: number;
  estimatedDeliveryTime: number;
  expiresAt: string;
  itemsCount: number;
  specialInstructions?: string;
}

export interface GetAvailableOrdersResponse {
  orders: AvailableOrder[];
}


