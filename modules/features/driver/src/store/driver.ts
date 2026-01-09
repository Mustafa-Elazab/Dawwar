import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { DriverState, DriverStatus, DriverLocation, ActiveDelivery, AvailableOrder } from './driver.types';

const initialState: DriverState = {
  status: 'offline',
  location: undefined,
  activeDelivery: undefined,
  availableOrders: [],
  todayEarnings: 0,
  weeklyEarnings: 0,
  monthlyEarnings: 0,
  totalEarnings: 0,
  availableBalance: 0,
  rating: 0,
  totalDeliveries: 0,
};

export const driverSlice = createSlice({
  name: 'driver',
  initialState,
  reducers: {
    setStatus(state, action: PayloadAction<DriverStatus>) {
      state.status = action.payload;
    },
    updateLocation(state, action: PayloadAction<DriverLocation>) {
      state.location = action.payload;
    },
    setActiveDelivery(state, action: PayloadAction<ActiveDelivery | undefined>) {
      state.activeDelivery = action.payload;
    },
    updateActiveDeliveryStatus(
      state,
      action: PayloadAction<{
        status: ActiveDelivery['status'];
        timestamp: string;
        pickupOtp?: string;
        deliveryOtp?: string;
      }>,
    ) {
      if (state.activeDelivery) {
        state.activeDelivery.status = action.payload.status;
        if (action.payload.status === 'picked_up') {
          state.activeDelivery.pickedUpAt = action.payload.timestamp;
        } else if (action.payload.status === 'delivered') {
          state.activeDelivery.deliveredAt = action.payload.timestamp;
        }
        if (action.payload.pickupOtp) {
          state.activeDelivery.pickupOtp = action.payload.pickupOtp;
        }
        if (action.payload.deliveryOtp) {
          state.activeDelivery.deliveryOtp = action.payload.deliveryOtp;
        }
      }
    },
    setAvailableOrders(state, action: PayloadAction<AvailableOrder[]>) {
      state.availableOrders = action.payload;
    },
    removeAvailableOrder(state, action: PayloadAction<string>) {
      state.availableOrders = state.availableOrders.filter(
        order => order.id !== action.payload,
      );
    },
    addAvailableOrder(state, action: PayloadAction<AvailableOrder>) {
      const exists = state.availableOrders.find(order => order.id === action.payload.id);
      if (!exists) {
        state.availableOrders.push(action.payload);
      }
    },
    setEarnings(
      state,
      action: PayloadAction<{
        today?: number;
        weekly?: number;
        monthly?: number;
        total?: number;
        availableBalance?: number;
      }>,
    ) {
      if (action.payload.today !== undefined) {
        state.todayEarnings = action.payload.today;
      }
      if (action.payload.weekly !== undefined) {
        state.weeklyEarnings = action.payload.weekly;
      }
      if (action.payload.monthly !== undefined) {
        state.monthlyEarnings = action.payload.monthly;
      }
      if (action.payload.total !== undefined) {
        state.totalEarnings = action.payload.total;
      }
      if (action.payload.availableBalance !== undefined) {
        state.availableBalance = action.payload.availableBalance;
      }
    },
    setStats(
      state,
      action: PayloadAction<{
        rating?: number;
        totalDeliveries?: number;
      }>,
    ) {
      if (action.payload.rating !== undefined) {
        state.rating = action.payload.rating;
      }
      if (action.payload.totalDeliveries !== undefined) {
        state.totalDeliveries = action.payload.totalDeliveries;
      }
    },
    resetDriver(state) {
      state.status = 'offline';
      state.location = undefined;
      state.activeDelivery = undefined;
      state.availableOrders = [];
    },
  },
});

export const {
  setStatus,
  updateLocation,
  setActiveDelivery,
  updateActiveDeliveryStatus,
  setAvailableOrders,
  removeAvailableOrder,
  addAvailableOrder,
  setEarnings,
  setStats,
  resetDriver,
} = driverSlice.actions;

export default driverSlice.reducer;


