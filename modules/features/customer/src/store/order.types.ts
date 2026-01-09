export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'on_the_way'
  | 'delivered'
  | 'cancelled';

export interface OrderItem {
  id: string;
  itemId?: string; // For structured items
  name: string;
  image?: string;
  price: number;
  quantity: number;
  options?: OrderItemOption[];
  notes?: string;
  // For free-form orders
  isFreeForm?: boolean;
  freeFormText?: string;
  freeFormAudioUri?: string;
}

export interface OrderItemOption {
  id: string;
  name: string;
  value: string;
  price?: number;
}

export interface OrderAddress {
  id: string;
  label: string;
  address: string;
  latitude: number;
  longitude: number;
  buildingNumber?: string;
  floor?: string;
  apartment?: string;
  notes?: string;
}

export interface Order {
  id: string;
  businessId: string;
  businessName: string;
  businessImage?: string;
  businessPhone?: string;
  items: OrderItem[];
  status: OrderStatus;
  statusHistory: OrderStatusUpdate[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  address: OrderAddress;
  specialInstructions?: string;
  paymentMethod: 'cash' | 'card' | 'wallet';
  estimatedDeliveryTime?: string; // ISO date string
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  driverLocation?: {
    latitude: number;
    longitude: number;
  };
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface OrderStatusUpdate {
  status: OrderStatus;
  timestamp: string; // ISO date string
  message?: string;
}

export interface OrderState {
  activeOrders: Order[];
  pastOrders: Order[];
  selectedOrder?: Order;
}


