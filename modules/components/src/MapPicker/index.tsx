import { Button } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text } from 'react-native-paper';
import { Card } from 'react-native-paper';
import { Icon } from 'react-native-paper';
import type { Props, Location } from './types';

// Mock MapPicker - in production, use react-native-maps
export default React.memo((props: Props) => {
  const { initialLocation, onLocationSelected, style } = props;
  const theme = useAppTheme();
  const [location, setLocation] = React.useState<Location | null>(
    initialLocation || null,
  );

  const handleSelectLocation = () => {
    // Mock: In production, open map picker
    // For now, use a mock location (Cairo, Egypt)
    const mockLocation: Location = {
      latitude: 30.0444,
      longitude: 31.2357,
      address: 'Cairo, Egypt',
    };
    setLocation(mockLocation);
    onLocationSelected(mockLocation);
    Alert.alert('Location Selected', mockLocation.address || 'Location picked');
  };

  return (
    <Card style={[styles.container, style]}>
      <Card.Content>
        {location ? (
          <View style={styles.locationContainer}>
            <Icon source="map-marker" size={32} color={theme.colors.primary} />
            <View style={styles.locationInfo}>
              <Text variant="bodyLarge" style={styles.address}>
                {location.address || 'Selected Location'}
              </Text>
              <Text variant="bodySmall" style={styles.coordinates}>
                {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
              </Text>
            </View>
            <Button
              title="Change"
              onPress={handleSelectLocation}
              variant="outline"
            />
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Icon source="map-marker-outline" size={48} color={theme.colors.onSurfaceVariant} />
            <Text variant="bodyMedium" style={styles.emptyText}>
              No location selected
            </Text>
            <Button
              title="Select Location"
              onPress={handleSelectLocation}
              variant="primary"
              style={styles.selectButton}
            />
          </View>
        )}
      </Card.Content>
    </Card>
  );
});

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationInfo: {
    flex: 1,
  },
  address: {
    fontWeight: '600',
    marginBottom: 4,
  },
  coordinates: {
    opacity: 0.7,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  emptyText: {
    marginTop: 12,
    marginBottom: 16,
    opacity: 0.7,
  },
  selectButton: {
    minWidth: 150,
  },
});

