import { Alert, Platform } from 'react-native';
import notifee from '@notifee/react-native';
import { analyticsService } from '../analytics';
import { hapticsService } from '../haptics';

interface AvailableOrder {
  orderId: string;
  deliveryFee: number;
  distance: number;
}

/**
 * Play notification sound for new delivery request
 */
export const playDeliveryRequestSound = () => {
  try {
    console.log('Playing delivery request notification sound');
    hapticsService.notification('success');
    // TODO: Integrate actual sound library
  } catch (error) {
    console.error('Error playing notification sound:', error);
  }
};

/**
 * Show notification for new delivery request
 */
export const showDeliveryRequestNotification = async (order: AvailableOrder) => {
  try {
    const settings = await notifee.requestPermission();

    if (settings.authorizationStatus >= 1) {
      const channelId = await notifee.createChannel({
        id: 'driver-delivery-requests',
        name: 'Delivery Requests',
        importance: Platform.OS === 'android' ? 4 : undefined,
        sound: 'default',
      });

      await notifee.displayNotification({
        title: 'New Delivery Request',
        body: `Order #${order.orderId} - ${order.deliveryFee.toFixed(2)} EGP - ${order.distance.toFixed(1)} km`,
        data: {
          orderId: order.orderId,
          type: 'driver_delivery_request',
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
      analyticsService.logEvent('driver_delivery_request_notification', {
        order_id: order.orderId,
        delivery_fee: order.deliveryFee,
        distance: order.distance,
      });
    }
  } catch (error) {
    console.error('Error showing delivery request notification:', error);
  }
};

/**
 * Show notification for driver assignment confirmation
 */
export const showDriverAssignmentNotification = async (orderId: string, businessName: string) => {
  try {
    const settings = await notifee.requestPermission();

    if (settings.authorizationStatus >= 1) {
      const channelId = await notifee.createChannel({
        id: 'driver-assignments',
        name: 'Driver Assignments',
        importance: Platform.OS === 'android' ? 4 : undefined,
        sound: 'default',
      });

      await notifee.displayNotification({
        title: 'Delivery Assigned',
        body: `You've been assigned to Order #${orderId} from ${businessName}`,
        data: {
          orderId,
          type: 'driver_assignment',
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

      hapticsService.notification('success');
    }
  } catch (error) {
    console.error('Error showing driver assignment notification:', error);
  }
};

