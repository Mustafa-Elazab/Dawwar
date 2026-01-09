import { store } from '@modules/store';
import { updateOrderStatus, updateOrderDriver, updateOrderDriverLocation } from '../store';
import type { OrderStatus } from '../store/order.types';
import type { Notification } from '@modules/core';

/**
 * Process order status notification
 * Updates order state when order status changes are received via push notifications
 */
export const processOrderNotification = (notification: Notification, data?: any) => {
  console.info('## OrderNotifications::processOrderNotification', notification, data);

  try {
    // Check if this is an order-related notification
    const orderId = data?.orderId || notification.key;
    const status = data?.status as OrderStatus | undefined;
    const driverId = data?.driverId as string | undefined;
    const driverName = data?.driverName as string | undefined;
    const driverPhone = data?.driverPhone as string | undefined;
    const latitude = data?.latitude as number | undefined;
    const longitude = data?.longitude as number | undefined;

    if (!orderId) {
      console.warn('Order notification missing orderId');
      return;
    }

    // Update order status if provided
    if (status) {
      store.dispatch(
        updateOrderStatus({
          orderId,
          status,
          timestamp: new Date().toISOString(),
          message: notification.message || `Order ${status}`,
        }),
      );
    }

    // Update driver info if provided
    if (driverId && driverName && driverPhone) {
      store.dispatch(
        updateOrderDriver({
          orderId,
          driverId,
          driverName,
          driverPhone,
        }),
      );
    }

    // Update driver location if provided
    if (latitude !== undefined && longitude !== undefined) {
      store.dispatch(
        updateOrderDriverLocation({
          orderId,
          latitude,
          longitude,
        }),
      );
    }
  } catch (error) {
    console.error('Error processing order notification:', error);
  }
};

/**
 * Check if notification is order-related
 */
export const isOrderNotification = (notification: Notification, data?: any): boolean => {
  const orderId = data?.orderId || notification.key;
  const hasOrderData = data?.status || data?.driverId || data?.latitude;
  return !!orderId && !!hasOrderData;
};


