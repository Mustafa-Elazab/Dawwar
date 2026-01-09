import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Address } from './addresses.types';

interface AddressesState {
  items: Address[];
}

const initialState: AddressesState = {
  items: [
    {
      id: '1',
      label: 'Home',
      address: '123 Main Street, Cairo',
      latitude: 30.0444,
      longitude: 31.2357,
      isDefault: true,
    },
    {
      id: '2',
      label: 'Work',
      address: '456 Business District, Giza',
      latitude: 30.0131,
      longitude: 31.2089,
      isDefault: false,
    },
  ],
};

export const addressesSlice = createSlice({
  name: 'addresses',
  initialState,
  reducers: {
    addAddress(state, action: PayloadAction<Address>) {
      // If this is set as default, remove default from others
      if (action.payload.isDefault) {
        state.items.forEach(item => {
          item.isDefault = false;
        });
      }
      state.items.push(action.payload);
    },
    updateAddress(state, action: PayloadAction<Address>) {
      const index = state.items.findIndex(item => item.id === action.payload.id);
      if (index >= 0) {
        // If this is set as default, remove default from others
        if (action.payload.isDefault) {
          state.items.forEach(item => {
            if (item.id !== action.payload.id) {
              item.isDefault = false;
            }
          });
        }
        state.items[index] = action.payload;
      }
    },
    removeAddress(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    setDefaultAddress(state, action: PayloadAction<string>) {
      state.items.forEach(item => {
        item.isDefault = item.id === action.payload;
      });
    },
    setAddresses(state, action: PayloadAction<Address[]>) {
      state.items = action.payload;
    },
  },
});

export const {
  addAddress,
  updateAddress,
  removeAddress,
  setDefaultAddress,
  setAddresses,
} = addressesSlice.actions;
export default addressesSlice.reducer;


