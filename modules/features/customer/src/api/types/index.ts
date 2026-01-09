export interface Business {
  id: string;
  name: string;
  image: string;
  category: string;
  rating: number;
  distance: string;
  deliveryTime: string;
  description?: string;
  phone?: string;
  address?: string;
  workingHours?: {
    day: string;
    open: string;
    close: string;
  }[];
  hasMenu?: boolean;
  items?: BusinessItem[];
}

export interface BusinessItem {
  id: string;
  name: string;
  description?: string;
  image?: string;
  price: number;
  category?: string;
  available?: boolean;
  options?: ItemOption[];
}

export interface ItemOption {
  id: string;
  name: string;
  type: 'single' | 'multiple';
  required?: boolean;
  choices: OptionChoice[];
}

export interface OptionChoice {
  id: string;
  name: string;
  price?: number;
}

export interface Category {
  id: string;
  name: string;
  image?: string;
  icon?: string;
}

export interface Order {
  id: string;
  businessName: string;
  items: string[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'on_the_way' | 'delivered' | 'cancelled';
  orderDate: string;
}

// Order Creation Types
export interface CreateOrderBody {
  businessId: string;
  items: CreateOrderItem[];
  addressId: string;
  specialInstructions?: string;
  paymentMethod: 'cash' | 'card' | 'wallet';
  // For free-form orders
  freeFormText?: string;
  freeFormAudioUri?: string;
}

export interface CreateOrderItem {
  itemId?: string; // For structured items
  name: string;
  price: number;
  quantity: number;
  options?: CreateOrderItemOption[];
  notes?: string;
  // For free-form
  isFreeForm?: boolean;
  freeFormText?: string;
  freeFormAudioUri?: string;
}

export interface CreateOrderItemOption {
  id: string;
  name: string;
  value: string;
  price?: number;
}

export interface CreateOrderResponse {
  order: Order;
  message: string;
}

// Address Types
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

export interface CreateAddressBody {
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

export interface UpdateAddressBody extends CreateAddressBody {
  id: string;
}

// Favorite Types
export interface Favorite {
  id: string;
  businessId: string;
  businessName: string;
  businessImage?: string;
  createdAt: string;
}

