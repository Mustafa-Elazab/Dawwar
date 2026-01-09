import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

const getLogMessage = (message: string) => `## HapticsService:: ${message}`;

/**
 * Haptic Feedback Service
 * Provides haptic feedback for important user actions
 * 
 * Note: For production, install expo-haptics or react-native-haptic-feedback
 * This is a mock implementation for development
 */
class HapticsService {
  /**
   * Trigger impact feedback
   */
  impact(style: 'light' | 'medium' | 'heavy' = 'medium') {
    try {
      if (Platform.OS === 'ios') {
        // Mock implementation - in production use expo-haptics
        console.log(getLogMessage(`Impact feedback: ${style}`));
        // Example: Haptics.impactAsync(Haptics.ImpactFeedbackStyle[style]);
      } else if (Platform.OS === 'android') {
        // Mock implementation - in production use react-native-haptic-feedback
        console.log(getLogMessage(`Impact feedback: ${style}`));
      }
    } catch (error) {
      console.warn(getLogMessage('Error triggering haptic feedback'), error);
    }
  }

  /**
   * Trigger notification feedback
   */
  notification(type: 'success' | 'warning' | 'error' = 'success') {
    try {
      if (Platform.OS === 'ios') {
        console.log(getLogMessage(`Notification feedback: ${type}`));
        // Example: Haptics.notificationAsync(Haptics.NotificationFeedbackType[type]);
      } else if (Platform.OS === 'android') {
        console.log(getLogMessage(`Notification feedback: ${type}`));
      }
    } catch (error) {
      console.warn(getLogMessage('Error triggering haptic feedback'), error);
    }
  }

  /**
   * Trigger selection feedback
   */
  selection() {
    try {
      if (Platform.OS === 'ios') {
        console.log(getLogMessage('Selection feedback'));
        // Example: Haptics.selectionAsync();
      } else if (Platform.OS === 'android') {
        console.log(getLogMessage('Selection feedback'));
      }
    } catch (error) {
      console.warn(getLogMessage('Error triggering haptic feedback'), error);
    }
  }
}

// Singleton instance
export const hapticsService = new HapticsService();


