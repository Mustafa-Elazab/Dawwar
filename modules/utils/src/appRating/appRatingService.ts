import { Platform, Linking, Alert } from 'react-native';

const getLogMessage = (message: string) => `## AppRatingService:: ${message}`;

/**
 * App Rating Service
 * Prompts users to rate the app after successful orders
 * 
 * Note: For production, use react-native-store-review or expo-store-review
 * This is a mock implementation for development
 */
class AppRatingService {
  /**
   * Check if we should prompt for rating
   * Based on number of successful orders and last prompt time
   */
  shouldPromptRating(successfulOrdersCount: number, lastPromptTime?: Date): boolean {
    // Prompt after 3 successful orders
    if (successfulOrdersCount < 3) {
      return false;
    }

    // Don't prompt if prompted in last 30 days
    if (lastPromptTime) {
      const daysSinceLastPrompt = (Date.now() - lastPromptTime.getTime()) / (1000 * 60 * 60 * 24);
      if (daysSinceLastPrompt < 30) {
        return false;
      }
    }

    return true;
  }

  /**
   * Prompt user to rate the app
   */
  async promptRating() {
    try {
      Alert.alert(
        'Enjoying Dawwar?',
        'If you love using Dawwar, would you mind taking a moment to rate it? It won\'t take more than a minute. Thanks for your support!',
        [
          {
            text: 'Not Now',
            style: 'cancel',
            onPress: () => {
              console.log(getLogMessage('User declined rating'));
            },
          },
          {
            text: 'Rate App',
            onPress: () => {
              this.openStore();
            },
          },
        ],
      );
    } catch (error) {
      console.error(getLogMessage('Error prompting rating'), error);
    }
  }

  /**
   * Open app store for rating
   */
  openStore() {
    try {
      const appStoreId = 'YOUR_APP_STORE_ID'; // Replace with actual app store ID
      const playStoreId = 'YOUR_PLAY_STORE_ID'; // Replace with actual play store ID

      const url =
        Platform.OS === 'ios'
          ? `https://apps.apple.com/app/id${appStoreId}?action=write-review`
          : `https://play.google.com/store/apps/details?id=${playStoreId}`;

      Linking.openURL(url).catch(error => {
        console.error(getLogMessage('Error opening store'), error);
      });
    } catch (error) {
      console.error(getLogMessage('Error opening store'), error);
    }
  }

  /**
   * Request rating (if available on platform)
   * Note: This requires react-native-store-review or expo-store-review
   */
  async requestRating() {
    try {
      // Mock implementation
      // In production, use:
      // import { requestReview } from 'react-native-store-review';
      // await requestReview();
      
      console.log(getLogMessage('Requesting in-app rating'));
      this.promptRating();
    } catch (error) {
      console.error(getLogMessage('Error requesting rating'), error);
    }
  }
}

// Singleton instance
export const appRatingService = new AppRatingService();


