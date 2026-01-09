export type OrderStatus = 'pending' | 'accepted' | 'preparing' | 'ready' | 'on_the_way' | 'delivered' | 'cancelled';

export interface BusinessOrder {
  id: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryLocation: {
    latitude: number;
    longitude: number;
  };
  orderType: 'items' | 'text' | 'voice';
  orderContent: {
    items?: Array<{
      itemId: string;
      name: string;
      quantity: number;
      price: number;
      options?: string[];
    }>;
    text?: string;
    voiceUrl?: string;
  };
  total: number;
  status: OrderStatus;
  deliveryFee?: number;
  specialInstructions?: string;
  createdAt: string;
  estimatedDeliveryTime?: number;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  rejectionReason?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  available: boolean;
  variants?: Array<{
    id: string;
    name: string;
    price: number;
  }>;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

export interface WorkingHours {
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
  open: string; // HH:mm format
  close: string; // HH:mm format
  isOpen: boolean;
}

export interface BusinessState {
  orders: BusinessOrder[];
  pendingOrders: BusinessOrder[];
  activeOrders: BusinessOrder[];
  menu: MenuCategory[];
  todayStats: {
    orders: number;
    revenue: number;
    averageOrderValue: number;
  };
  workingHours: WorkingHours[];
  businessInfo: {
    name: string;
    logo?: string;
    photos?: string[];
    category: string;
    description?: string;
    location: {
      latitude: number;
      longitude: number;
      address: string;
    };
    phoneNumbers: string[];
    priceRange: 'budget' | 'moderate' | 'expensive' | 'luxury';
  };
}


