import { Alert, Platform } from 'react-native';
import notifee from '@notifee/react-native';
import { analyticsService } from '../analytics';
import { hapticsService } from '../haptics';

interface BusinessOrder {
  orderId: string;
  total: number;
}

/**
 * Play notification sound for new business order
 */
export const playNewOrderSound = () => {
  try {
    // Mock sound playback
    console.log('Playing new order notification sound');
    hapticsService.notification('success');
    
    // TODO: Integrate actual sound library
  } catch (error) {
    console.error('Error playing notification sound:', error);
  }
};

/**
 * Show local notification for new business order
 */
export const showNewOrderNotification = async (order: BusinessOrder) => {
  try {
    const settings = await notifee.requestPermission();

    if (settings.authorizationStatus >= 1) {
      const channelId = await notifee.createChannel({
        id: 'business-new-orders',
        name: 'New Orders',
        importance: Platform.OS === 'android' ? 4 : undefined,
        sound: 'default',
      });

      await notifee.displayNotification({
        title: 'New Order Received',
        body: `Order #${order.orderId} - ${order.total.toFixed(2)} EGP`,
        data: {
          orderId: order.orderId,
          type: 'business_new_order',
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
      analyticsService.logEvent('business_new_order_notification', {
        order_id: order.orderId,
        order_value: order.total,
      });
    }
  } catch (error) {
    console.error('Error showing new order notification:', error);
  }
};

/**
 * Process new business order notification
 */
export const processNewBusinessOrder = (dispatch: any, order: BusinessOrder) => {
  // Play sound
  playNewOrderSound();

  // Show notification
  showNewOrderNotification(order);

  // Add to Redux - import addPendingOrder from business store
  // dispatch(addPendingOrder(order));

  // Show alert (optional)
  Alert.alert(
    'New Order Received',
    `Order #${order.orderId}\n${order.total.toFixed(2)} EGP`,
    [
      {
        text: 'View',
        onPress: () => {
          // Navigation handled by component
        },
      },
      {
        text: 'Dismiss',
        style: 'cancel',
      },
    ],
  );
};

