import { Alert, Platform } from 'react-native';
import notifee from '@notifee/react-native';
import { useAppDispatch } from '@modules/store';
import { addAvailableOrder } from '../store';
import type { AvailableOrder } from '../store/driver.types';

/**
 * Play notification sound for new delivery request
 * Note: For production, use react-native-sound or react-native-sound-player
 */
export const playDeliveryNotificationSound = () => {
  try {
    // Mock sound playback
    // In production, use actual sound library
    console.log('Playing delivery notification sound');
    
    // TODO: Integrate actual sound library
    // Example with react-native-sound:
    // const sound = new Sound('notification.mp3', Sound.MAIN_BUNDLE);
    // sound.play();
  } catch (error) {
    console.error('Error playing notification sound:', error);
  }
};

/**
 * Show local notification for new delivery request
 */
export const showDeliveryNotification = async (order: AvailableOrder) => {
  try {
    // Request notification permissions
    const settings = await notifee.requestPermission();

    if (settings.authorizationStatus >= 1) {
      // Create channel for Android
      const channelId = await notifee.createChannel({
        id: 'delivery-requests',
        name: 'Delivery Requests',
        importance: Platform.OS === 'android' ? 4 : undefined, // High importance
        sound: 'default',
      });

      // Display notification
      await notifee.displayNotification({
        title: 'New Delivery Request',
        body: `Order #${order.orderId} - ${order.deliveryFee.toFixed(2)} EGP`,
        data: {
          orderId: order.orderId,
          type: 'delivery_request',
        },
        android: {
          channelId,
          importance: 4, // High importance
          sound: 'default',
          pressAction: {
            id: 'default',
          },
        },
        ios: {
          sound: 'default',
        },
      });
    }
  } catch (error) {
    console.error('Error showing delivery notification:', error);
  }
};

/**
 * Process delivery request notification
 * Called when a new delivery request is received
 */
export const processDeliveryRequest = (dispatch: any, order: AvailableOrder) => {
  // Play sound
  playDeliveryNotificationSound();

  // Show notification
  showDeliveryNotification(order);

  // Add to available orders in Redux
  dispatch(addAvailableOrder(order));

  // Show alert (optional - can be removed if not needed)
  Alert.alert(
    'New Delivery Request',
    `Order #${order.orderId}\n${order.deliveryFee.toFixed(2)} EGP - ${order.distance.toFixed(1)} km`,
    [
      {
        text: 'View',
        onPress: () => {
          // Navigation will be handled by the component
        },
      },
      {
        text: 'Dismiss',
        style: 'cancel',
      },
    ],
  );
};
