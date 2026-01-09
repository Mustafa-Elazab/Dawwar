import { Platform } from 'react-native';
import * as React from 'react';
import { useAppDispatch, useAppSelector } from '@modules/store';
import { updateLocation } from '../store';
import type { DriverLocation } from '../store/driver.types';

/**
 * Background location tracking service for drivers
 * Updates driver location when online
 * 
 * Note: For production, use expo-location or react-native-geolocation-service
 * This is a mock implementation for development
 */
class DriverLocationTrackingService {
  private intervalId: NodeJS.Timeout | null = null;
  private dispatch: any = null;
  private isTracking = false;

  async startTracking(dispatch: any) {
    if (this.isTracking) {
      return;
    }

    this.dispatch = dispatch;

    try {
      // Mock location tracking - update every 10 seconds
      // In production, use actual location services
      this.intervalId = setInterval(() => {
        // Mock location update (Cairo area)
        const mockLocation: DriverLocation = {
          latitude: 30.0444 + (Math.random() - 0.5) * 0.01,
          longitude: 31.2357 + (Math.random() - 0.5) * 0.01,
          timestamp: new Date().toISOString(),
        };

        this.dispatch(updateLocation(mockLocation));

        // TODO: Send location to backend API
        // This would be done via an API call to update driver location
      }, 10000); // Update every 10 seconds

      this.isTracking = true;
      console.log('Location tracking started (mock)');
    } catch (error) {
      console.error('Error starting location tracking:', error);
    }
  }

  stopTracking() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isTracking = false;
    this.dispatch = null;
    console.log('Location tracking stopped');
  }

  isTrackingActive(): boolean {
    return this.isTracking;
  }
}

// Singleton instance
export const driverLocationTracking = new DriverLocationTrackingService();

// React Hook for location tracking
export const useDriverLocationTracking = () => {
  const dispatch = useAppDispatch();
  const driverStatus = useAppSelector(state => state.driver.status);

  React.useEffect(() => {
    if (driverStatus === 'online' || driverStatus === 'busy') {
      driverLocationTracking.startTracking(dispatch);
    } else {
      driverLocationTracking.stopTracking();
    }

    return () => {
      driverLocationTracking.stopTracking();
    };
  }, [dispatch, driverStatus]);
};
