import crashlytics from '@react-native-firebase/crashlytics';
import { default as Config } from 'react-native-config';

const getLogMessage = (message: string) => `## CrashlyticsService:: ${message}`;

/**
 * Firebase Crashlytics Service
 * Logs errors and exceptions throughout the app
 */
class CrashlyticsService {
  /**
   * Log a non-fatal error
   */
  logError(error: Error, context?: Record<string, any>) {
    try {
      if (Config.ENV_NAME === 'Unit Testing') {
        return;
      }

      console.error(getLogMessage('Logging error'), error, context);
      crashlytics().recordError(error);
      
      if (context) {
        Object.entries(context).forEach(([key, value]) => {
          crashlytics().setAttribute(key, String(value));
        });
      }
    } catch (crashlyticsError) {
      console.error(getLogMessage('Error logging to Crashlytics'), crashlyticsError);
    }
  }

  /**
   * Set user identifier
   */
  setUserId(userId: string) {
    try {
      crashlytics().setUserId(userId);
    } catch (error) {
      console.error(getLogMessage('Error setting user ID'), error);
    }
  }

  /**
   * Set custom attribute
   */
  setAttribute(key: string, value: string) {
    try {
      crashlytics().setAttribute(key, value);
    } catch (error) {
      console.error(getLogMessage('Error setting attribute'), error);
    }
  }

  /**
   * Log a custom message
   */
  log(message: string) {
    try {
      crashlytics().log(message);
    } catch (error) {
      console.error(getLogMessage('Error logging message'), error);
    }
  }

  /**
   * Force a crash for testing (only in development)
   */
  crash() {
    if (Config.ENV_NAME === 'development' || Config.ENV_NAME === 'Development') {
      crashlytics().crash();
    }
  }
}

// Singleton instance
export const crashlyticsService = new CrashlyticsService();


