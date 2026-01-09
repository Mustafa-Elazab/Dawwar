import { Alert, Platform } from 'react-native';
import notifee from '@notifee/react-native';
import { analyticsService } from '../analytics';
import { hapticsService } from '../haptics';

type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'on_the_way' | 'delivered' | 'cancelled';

/**
 * Show notification for customer order status update
 */
export const showOrderStatusNotification = async (
  orderId: string,
  status: OrderStatus,
  message?: string,
) => {
  try {
    const settings = await notifee.requestPermission();

    if (settings.authorizationStatus >= 1) {
      const channelId = await notifee.createChannel({
        id: 'customer-order-updates',
        name: 'Order Updates',
        importance: Platform.OS === 'android' ? 4 : undefined,
        sound: 'default',
      });

      const statusMessages: Record<OrderStatus, string> = {
        pending: 'Order is being processed',
        confirmed: 'Order confirmed',
        preparing: 'Your order is being prepared',
        ready: 'Your order is ready',
        on_the_way: 'Your order is on the way',
        delivered: 'Your order has been delivered',
        cancelled: 'Order cancelled',
      };

      await notifee.displayNotification({
        title: `Order #${orderId}`,
        body: message || statusMessages[status] || 'Order status updated',
        data: {
          orderId,
          status,
          type: 'customer_order_update',
        },
        android: {
          channelId,
          importance: 4,
          sound: 'default',
          pressAction: {
            id: 'default',
          },
        },
        ios: {
          sound: 'default',
        },
      });

      // Track analytics
      analyticsService.logOrderStatusUpdate(orderId, status);

      // Haptic feedback
      if (status === 'delivered') {
        hapticsService.notification('success');
      } else if (status === 'cancelled') {
        hapticsService.notification('error');
      } else {
        hapticsService.notification('warning');
      }
    }
  } catch (error) {
    console.error('Error showing order status notification:', error);
  }
};

