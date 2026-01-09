import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { CartState, CartItem, CartItemOption } from './cart.types';

const initialState: CartState = {
  items: [],
  businessId: undefined,
  total: 0,
  subtotal: 0,
  deliveryFee: 0,
  tax: 0,
};

const calculateTotals = (state: CartState) => {
  state.subtotal = state.items.reduce(
    (sum, item) => {
      const itemPrice = item.price;
      const optionsPrice = item.options?.reduce((optSum, opt) => optSum + (opt.price || 0), 0) || 0;
      return sum + (itemPrice + optionsPrice) * item.quantity;
    },
    0,
  );
  
  // Mock delivery fee: 10 EGP or free for orders over 100 EGP
  state.deliveryFee = state.subtotal >= 100 ? 0 : 10;
  
  // Mock tax: 14% VAT
  state.tax = state.subtotal * 0.14;
  
  state.total = state.subtotal + state.deliveryFee + state.tax;
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<CartItem>) {
      const newItem = action.payload;
      
      // Check if item already exists (same itemId and same options)
      const existingItemIndex = state.items.findIndex(
        item =>
          item.itemId === newItem.itemId &&
          item.businessId === newItem.businessId &&
          JSON.stringify(item.options) === JSON.stringify(newItem.options),
      );

      if (existingItemIndex >= 0) {
        // Update quantity
        state.items[existingItemIndex].quantity += newItem.quantity;
      } else {
        // Add new item
        state.items.push(newItem);
      }

      // Set business ID if cart is empty or same business
      if (!state.businessId || state.businessId === newItem.businessId) {
        state.businessId = newItem.businessId;
      }

      calculateTotals(state);
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.id !== action.payload);
      
      // Clear business ID if cart is empty
      if (state.items.length === 0) {
        state.businessId = undefined;
      }
      
      calculateTotals(state);
    },
    updateCartItemQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const item = state.items.find(item => item.id === action.payload.id);
      if (item) {
        if (action.payload.quantity <= 0) {
          // Remove item if quantity is 0 or less
          state.items = state.items.filter(item => item.id !== action.payload.id);
        } else {
          item.quantity = action.payload.quantity;
        }
        calculateTotals(state);
      }
    },
    updateCartItemNotes(state, action: PayloadAction<{ id: string; notes: string }>) {
      const item = state.items.find(item => item.id === action.payload.id);
      if (item) {
        item.notes = action.payload.notes;
      }
    },
    clearCart(state) {
      state.items = [];
      state.businessId = undefined;
      state.total = 0;
      state.subtotal = 0;
      state.deliveryFee = 0;
      state.tax = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateCartItemQuantity,
  updateCartItemNotes,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;


