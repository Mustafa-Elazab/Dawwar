import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { BusinessState, BusinessOrder, MenuItem, MenuCategory, WorkingHours } from './business.types';

const initialState: BusinessState = {
  orders: [],
  pendingOrders: [],
  activeOrders: [],
  menu: [],
  todayStats: {
    orders: 0,
    revenue: 0,
    averageOrderValue: 0,
  },
  workingHours: [],
  businessInfo: {
    name: '',
    category: '',
    location: {
      latitude: 30.0444,
      longitude: 31.2357,
      address: '',
    },
    phoneNumbers: [],
    priceRange: 'moderate',
  },
};

export const businessSlice = createSlice({
  name: 'business',
  initialState,
  reducers: {
    addOrder(state, action: PayloadAction<BusinessOrder>) {
      const order = action.payload;
      state.orders.push(order);
      if (order.status === 'pending') {
        state.pendingOrders.push(order);
      } else if (['accepted', 'preparing', 'ready', 'on_the_way'].includes(order.status)) {
        state.activeOrders.push(order);
      }
    },
    updateOrder(state, action: PayloadAction<BusinessOrder>) {
      const updatedOrder = action.payload;
      const orderIndex = state.orders.findIndex(o => o.id === updatedOrder.id);
      if (orderIndex !== -1) {
        state.orders[orderIndex] = updatedOrder;
      }

      // Update pending orders
      const pendingIndex = state.pendingOrders.findIndex(o => o.id === updatedOrder.id);
      if (pendingIndex !== -1) {
        if (updatedOrder.status === 'pending') {
          state.pendingOrders[pendingIndex] = updatedOrder;
        } else {
          state.pendingOrders.splice(pendingIndex, 1);
          if (['accepted', 'preparing', 'ready', 'on_the_way'].includes(updatedOrder.status)) {
            state.activeOrders.push(updatedOrder);
          }
        }
      } else {
        if (updatedOrder.status === 'pending') {
          state.pendingOrders.push(updatedOrder);
        }
      }

      // Update active orders
      const activeIndex = state.activeOrders.findIndex(o => o.id === updatedOrder.id);
      if (activeIndex !== -1) {
        if (['accepted', 'preparing', 'ready', 'on_the_way'].includes(updatedOrder.status)) {
          state.activeOrders[activeIndex] = updatedOrder;
        } else {
          state.activeOrders.splice(activeIndex, 1);
        }
      } else {
        if (['accepted', 'preparing', 'ready', 'on_the_way'].includes(updatedOrder.status)) {
          state.activeOrders.push(updatedOrder);
        }
      }
    },
    removeOrder(state, action: PayloadAction<string>) {
      const orderId = action.payload;
      state.orders = state.orders.filter(o => o.id !== orderId);
      state.pendingOrders = state.pendingOrders.filter(o => o.id !== orderId);
      state.activeOrders = state.activeOrders.filter(o => o.id !== orderId);
    },
    setMenu(state, action: PayloadAction<MenuCategory[]>) {
      state.menu = action.payload;
    },
    addMenuItem(state, action: PayloadAction<{ categoryId: string; item: MenuItem }>) {
      const { categoryId, item } = action.payload;
      const category = state.menu.find(c => c.id === categoryId);
      if (category) {
        category.items.push(item);
      } else {
        // Create new category
        state.menu.push({
          id: categoryId,
          name: categoryId,
          items: [item],
        });
      }
    },
    updateMenuItem(state, action: PayloadAction<MenuItem>) {
      const updatedItem = action.payload;
      for (const category of state.menu) {
        const itemIndex = category.items.findIndex(i => i.id === updatedItem.id);
        if (itemIndex !== -1) {
          category.items[itemIndex] = updatedItem;
          break;
        }
      }
    },
    removeMenuItem(state, action: PayloadAction<string>) {
      const itemId = action.payload;
      for (const category of state.menu) {
        const itemIndex = category.items.findIndex(i => i.id === itemId);
        if (itemIndex !== -1) {
          category.items.splice(itemIndex, 1);
          // Remove category if empty
          if (category.items.length === 0) {
            const categoryIndex = state.menu.findIndex(c => c.id === category.id);
            if (categoryIndex !== -1) {
              state.menu.splice(categoryIndex, 1);
            }
          }
          break;
        }
      }
    },
    setTodayStats(
      state,
      action: PayloadAction<{
        orders?: number;
        revenue?: number;
        averageOrderValue?: number;
      }>,
    ) {
      if (action.payload.orders !== undefined) {
        state.todayStats.orders = action.payload.orders;
      }
      if (action.payload.revenue !== undefined) {
        state.todayStats.revenue = action.payload.revenue;
      }
      if (action.payload.averageOrderValue !== undefined) {
        state.todayStats.averageOrderValue = action.payload.averageOrderValue;
      }
    },
    setWorkingHours(state, action: PayloadAction<WorkingHours[]>) {
      state.workingHours = action.payload;
    },
    updateBusinessInfo(
      state,
      action: PayloadAction<Partial<BusinessState['businessInfo']>>,
    ) {
      state.businessInfo = {
        ...state.businessInfo,
        ...action.payload,
      };
    },
    resetBusiness(state) {
      state.orders = [];
      state.pendingOrders = [];
      state.activeOrders = [];
      state.menu = [];
      state.todayStats = {
        orders: 0,
        revenue: 0,
        averageOrderValue: 0,
      };
    },
  },
});

export const {
  addOrder,
  updateOrder,
  removeOrder,
  setMenu,
  addMenuItem,
  updateMenuItem,
  removeMenuItem,
  setTodayStats,
  setWorkingHours,
  updateBusinessInfo,
  resetBusiness,
} = businessSlice.actions;

export default businessSlice.reducer;


