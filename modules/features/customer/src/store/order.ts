import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { OrderState, Order, OrderStatus } from './order.types';

const initialState: OrderState = {
  activeOrders: [],
  pastOrders: [],
  selectedOrder: undefined,
};

export const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    addOrder(state, action: PayloadAction<Order>) {
      state.activeOrders.push(action.payload);
    },
    updateOrderStatus(
      state,
      action: PayloadAction<{ orderId: string; status: OrderStatus; message?: string }>,
    ) {
      const { orderId, status, message } = action.payload;
      const order =
        state.activeOrders.find(o => o.id === orderId) ||
        state.pastOrders.find(o => o.id === orderId);

      if (order) {
        order.status = status;
        order.statusHistory.push({
          status,
          timestamp: new Date().toISOString(),
          message,
        });
        order.updatedAt = new Date().toISOString();

        // Move to past orders if delivered or cancelled
        if (status === 'delivered' || status === 'cancelled') {
          state.activeOrders = state.activeOrders.filter(o => o.id !== orderId);
          state.pastOrders.push(order);
        }
      }
    },
    updateOrderDriver(
      state,
      action: PayloadAction<{
        orderId: string;
        driverId: string;
        driverName: string;
        driverPhone: string;
      }>,
    ) {
      const { orderId, driverId, driverName, driverPhone } = action.payload;
      const order =
        state.activeOrders.find(o => o.id === orderId) ||
        state.pastOrders.find(o => o.id === orderId);

      if (order) {
        order.driverId = driverId;
        order.driverName = driverName;
        order.driverPhone = driverPhone;
        order.updatedAt = new Date().toISOString();
      }
    },
    updateOrderDriverLocation(
      state,
      action: PayloadAction<{
        orderId: string;
        latitude: number;
        longitude: number;
      }>,
    ) {
      const { orderId, latitude, longitude } = action.payload;
      const order =
        state.activeOrders.find(o => o.id === orderId) ||
        state.pastOrders.find(o => o.id === orderId);

      if (order) {
        order.driverLocation = { latitude, longitude };
        order.updatedAt = new Date().toISOString();
      }
    },
    setSelectedOrder(state, action: PayloadAction<Order | undefined>) {
      state.selectedOrder = action.payload;
    },
    removeOrder(state, action: PayloadAction<string>) {
      state.activeOrders = state.activeOrders.filter(o => o.id !== action.payload);
      state.pastOrders = state.pastOrders.filter(o => o.id !== action.payload);
      if (state.selectedOrder?.id === action.payload) {
        state.selectedOrder = undefined;
      }
    },
    clearOrders(state) {
      state.activeOrders = [];
      state.pastOrders = [];
      state.selectedOrder = undefined;
    },
  },
});

export const {
  addOrder,
  updateOrderStatus,
  updateOrderDriver,
  updateOrderDriverLocation,
  setSelectedOrder,
  removeOrder,
  clearOrders,
} = orderSlice.actions;

export default orderSlice.reducer;
