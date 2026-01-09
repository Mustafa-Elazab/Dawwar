export interface CartItem {
  id: string;
  businessId: string;
  businessName: string;
  itemId?: string; // For structured items
  name: string;
  image?: string;
  price: number;
  quantity: number;
  options?: CartItemOption[];
  notes?: string;
  // For free-form orders (text/voice)
  isFreeForm?: boolean;
  freeFormText?: string;
  freeFormAudioUri?: string;
}

export interface CartItemOption {
  id: string;
  name: string;
  value: string;
  price?: number;
}

export interface CartState {
  items: CartItem[];
  businessId?: string; // Current business (for single business cart)
  total: number;
  subtotal: number;
  deliveryFee: number;
  tax: number;
}


