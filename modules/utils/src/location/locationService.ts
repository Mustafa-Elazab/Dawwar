// Mock location service - in production, use @react-native-community/geolocation or expo-location

export interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;
}

const getLogMessage = (message: string) => `## LocationService:: ${message}`;

/**
 * Get user's current location
 * Mock implementation - returns Cairo, Egypt coordinates
 * In production, use actual geolocation API
 */
export const getCurrentLocation = async (): Promise<Location> => {
  console.info(getLogMessage('getCurrentLocation'));

  return new Promise((resolve) => {
    setTimeout(() => {
      // Mock: Return Cairo, Egypt coordinates
      resolve({
        latitude: 30.0444,
        longitude: 31.2357,
        accuracy: 10,
      });
    }, 500);
  });
};

/**
 * Calculate distance between two coordinates using Haversine formula
 * @param lat1 Latitude of first point
 * @param lon1 Longitude of first point
 * @param lat2 Latitude of second point
 * @param lon2 Longitude of second point
 * @returns Distance in kilometers
 */
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number => {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.round(distance * 10) / 10; // Round to 1 decimal place
};

/**
 * Format distance for display
 */
export const formatDistance = (distanceKm: number): string => {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} m`;
  }
  return `${distanceKm.toFixed(1)} km`;
};


