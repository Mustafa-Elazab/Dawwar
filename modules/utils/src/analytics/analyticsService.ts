import { getAnalytics, logEvent } from '@react-native-firebase/analytics';
import { default as Config } from 'react-native-config';

const getLogMessage = (message: string) => `## AnalyticsService:: ${message}`;

/**
 * Firebase Analytics Service
 * Tracks user actions and events throughout the app
 */
class AnalyticsService {
  private analytics = getAnalytics();

  /**
   * Log a custom event
   */
  logEvent(eventName: string, parameters?: Record<string, any>) {
    try {
      if (Config.ENV_NAME === 'Unit Testing') {
        return;
      }

      console.info(getLogMessage(`Logging event: ${eventName}`), parameters);
      logEvent(this.analytics, eventName, parameters);
    } catch (error) {
      console.error(getLogMessage('Error logging event'), error);
    }
  }

  /**
   * Track screen views
   */
  logScreenView(screenName: string, screenClass?: string) {
    this.logEvent('screen_view', {
      screen_name: screenName,
      screen_class: screenClass || screenName,
    });
  }

  /**
   * Track search events
   */
  logSearch(searchTerm: string, filters?: Record<string, any>) {
    this.logEvent('search', {
      search_term: searchTerm,
      ...filters,
    });
  }

  /**
   * Track add to cart events
   */
  logAddToCart(itemId: string, itemName: string, category: string, price: number, quantity: number = 1) {
    this.logEvent('add_to_cart', {
      item_id: itemId,
      item_name: itemName,
      item_category: category,
      price,
      quantity,
      value: price * quantity,
    });
  }

  /**
   * Track order placement
   */
  logPlaceOrder(orderId: string, value: number, items: Array<{ id: string; name: string; quantity: number }>) {
    this.logEvent('purchase', {
      transaction_id: orderId,
      value,
      currency: 'EGP',
      items: items.map(item => ({
        item_id: item.id,
        item_name: item.name,
        quantity: item.quantity,
      })),
    });
  }

  /**
   * Track order status updates
   */
  logOrderStatusUpdate(orderId: string, status: string) {
    this.logEvent('order_status_update', {
      order_id: orderId,
      status,
    });
  }

  /**
   * Track delivery completion
   */
  logDeliveryCompleted(orderId: string, deliveryTime: number) {
    this.logEvent('delivery_completed', {
      order_id: orderId,
      delivery_time_minutes: deliveryTime,
    });
  }

  /**
   * Track driver assignment
   */
  logDriverAssignment(orderId: string, driverId: string, assignmentType: 'manual' | 'auto') {
    this.logEvent('driver_assignment', {
      order_id: orderId,
      driver_id: driverId,
      assignment_type: assignmentType,
    });
  }

  /**
   * Track business order acceptance/rejection
   */
  logOrderAction(orderId: string, action: 'accepted' | 'rejected', reason?: string) {
    this.logEvent('order_action', {
      order_id: orderId,
      action,
      reason,
    });
  }

  /**
   * Track menu item management
   */
  logMenuItemAction(itemId: string, action: 'added' | 'updated' | 'deleted', category: string) {
    this.logEvent('menu_item_action', {
      item_id: itemId,
      action,
      category,
    });
  }
}

// Singleton instance
export const analyticsService = new AnalyticsService();


