import { Screen, ScrollContainer, Button, Rating, EmptyState } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity } from 'react-native';
import { Icon, Card } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { BusinessStackScreenProps } from '../../navigation';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { updateOrder } from '../../store';
import { Toast } from 'toastify-react-native';
import styles from './styles';

// Mock available drivers
const MOCK_DRIVERS = [
  { id: '1', name: 'Ahmed Ali', rating: 4.8, distance: 2.5, phone: '+201234567890' },
  { id: '2', name: 'Mohamed Hassan', rating: 4.6, distance: 3.2, phone: '+201234567891' },
  { id: '3', name: 'Omar Ibrahim', rating: 4.9, distance: 1.8, phone: '+201234567892' },
];

export default React.memo(() => {
  const theme = useAppTheme();
  const route = useRoute<BusinessStackScreenProps<'driverAssignment'>['route']>();
  const navigation = useNavigation<BusinessStackScreenProps<'driverAssignment'>['navigation']>();
  const { orderId } = route.params;
  const dispatch = useAppDispatch();
  const order = useAppSelector(state =>
    state.business.orders.find(o => o.orderId === orderId),
  );

  const handleAssignDriver = (driverId: string, driverName: string) => {
    if (!order) return;

    dispatch(
      updateOrder({
        ...order,
        driverId,
        driverName,
        status: 'accepted',
      }),
    );
    Toast.show({
      type: 'success',
      text1: 'Driver Assigned',
      text2: `${driverName} has been assigned to this order`,
    });
    navigation.goBack();
  };

  const handleAutoAssign = () => {
    if (!order) return;

    // Find nearest driver
    const nearestDriver = MOCK_DRIVERS.reduce((nearest, driver) =>
      driver.distance < nearest.distance ? driver : nearest,
    );

    handleAssignDriver(nearestDriver.id, nearestDriver.name);
  };

  if (!order) {
    return (
      <Screen>
        <ScrollContainer style={styles.container}>
          <Text style={[styles.errorText, { color: theme.colors.error }]}>
            Order not found
          </Text>
        </ScrollContainer>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon source="arrow-left" size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>
            Assign Driver
          </Text>
          <View style={{ width: 24 }} />
        </View>

        <Card style={[styles.orderCard, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.orderId, { color: theme.colors.onSurface }]}>
            Order #{order.orderId}
          </Text>
          <Text style={[styles.orderAddress, { color: theme.colors.onSurfaceVariant }]}>
            {order.deliveryAddress}
          </Text>
        </Card>

        <Button
          mode="contained"
          onPress={handleAutoAssign}
          style={styles.autoAssignButton}
          icon="map-marker"
        >
          Auto-Assign (Nearest Driver)
        </Button>

        <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
          Available Drivers
        </Text>

        <FlatList
          data={MOCK_DRIVERS.sort((a, b) => a.distance - b.distance)}
          renderItem={({ item }) => (
            <Card style={[styles.driverCard, { backgroundColor: theme.colors.surface }]}>
              <View style={styles.driverContent}>
                <View style={styles.driverInfo}>
                  <Icon source="account-circle" size={48} color={theme.colors.primary} />
                  <View style={styles.driverText}>
                    <Text style={[styles.driverName, { color: theme.colors.onSurface }]}>
                      {item.name}
                    </Text>
                    <View style={styles.driverDetails}>
                      <Rating rating={item.rating} size={16} readonly showLabel />
                      <View style={styles.distanceRow}>
                        <Icon source="map-marker" size={16} color={theme.colors.onSurfaceVariant} />
                        <Text style={[styles.distance, { color: theme.colors.onSurfaceVariant }]}>
                          {item.distance.toFixed(1)} km
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <Button
                  mode="contained"
                  onPress={() => handleAssignDriver(item.id, item.name)}
                  style={styles.assignButton}
                >
                  Assign
                </Button>
              </View>
            </Card>
          )}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.driversList}
        />
      </ScrollContainer>
    </Screen>
  );
});


