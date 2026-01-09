import { Screen, ScrollContainer, Button, StatsCard, EmptyState } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { Icon, Card, Switch } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { useNavigation } from '@react-navigation/native';
import type { DriverTabsScreenProps, DriverStackScreenProps } from '../../navigation';
import { setStatus, removeAvailableOrder } from '../../store';
import { useUpdateDriverStatusApi, useAcceptDeliveryApi } from '../../api';
import { useDriverLocationTracking } from '../../utils/locationTracking';
import { Toast } from 'toastify-react-native';
import OrderRequestCard from '../../components/OrderRequestCard';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<DriverTabsScreenProps<'dashboard'>['navigation']>();
  const stackNavigation = navigation.getParent<DriverStackScreenProps<'activeDelivery'>['navigation']>();
  const dispatch = useAppDispatch();
  const driver = useAppSelector(state => state.driver);
  const [isOnline, setIsOnline] = React.useState(driver.status === 'online');

  // Start/stop location tracking based on online status
  useDriverLocationTracking();

  const updateStatusMutation = useUpdateDriverStatusApi({
    onSuccess: () => {
      // Status updated successfully
    },
    onError: error => {
      Toast.show({
        type: 'error',
        text1: 'Status Update Failed',
        text2: error?.errorMessage || 'Failed to update status',
      });
      // Revert toggle
      setIsOnline(!value);
    },
  });

  const acceptDeliveryMutation = useAcceptDeliveryApi({
    onSuccess: data => {
      Toast.show({
        type: 'success',
        text1: 'Delivery Accepted',
        text2: 'You have accepted this delivery request',
      });
      stackNavigation?.navigate('activeDelivery', { orderId: data.delivery.orderId });
    },
    onError: error => {
      Toast.show({
        type: 'error',
        text1: 'Accept Failed',
        text2: error?.errorMessage || 'Failed to accept delivery',
      });
    },
  });

  const handleToggleStatus = (value: boolean) => {
    const newStatus = value ? 'online' : 'offline';
    setIsOnline(value);
    dispatch(setStatus(newStatus));
    
    // Update status on backend
    updateStatusMutation.mutate({
      body: { status: newStatus },
    });

    Toast.show({
      type: value ? 'success' : 'info',
      text1: value ? 'You are now online' : 'You are now offline',
      text2: value
        ? 'You will receive delivery requests'
        : 'You will not receive new requests',
    });
  };

  const renderAvailableOrder = ({ item }: { item: typeof driver.availableOrders[0] }) => (
    <OrderRequestCard
      order={item}
      onAccept={() => {
        acceptDeliveryMutation.mutate({
          body: { orderId: item.orderId },
        });
      }}
      onReject={() => {
        dispatch(removeAvailableOrder(item.id));
        Toast.show({
          type: 'info',
          text1: 'Order Rejected',
          text2: 'You have rejected this delivery request',
        });
      }}
    />
  );

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        {/* Online/Offline Toggle */}
        <Card style={[styles.statusCard, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.statusHeader}>
            <View style={styles.statusInfo}>
              <Icon
                source={isOnline ? 'radio' : 'radio-off'}
                size={32}
                color={isOnline ? theme.colors.primary : theme.colors.outline}
              />
              <View style={styles.statusText}>
                <Text style={[styles.statusLabel, { color: theme.colors.onSurface }]}>
                  {isOnline ? 'Online' : 'Offline'}
                </Text>
                <Text style={[styles.statusSubtext, { color: theme.colors.onSurfaceVariant }]}>
                  {isOnline
                    ? 'Available for deliveries'
                    : 'Not receiving delivery requests'}
                </Text>
              </View>
            </View>
            <Switch
              value={isOnline}
              onValueChange={handleToggleStatus}
              color={theme.colors.primary}
            />
          </View>
        </Card>

        {/* Today's Earnings */}
        <Card style={[styles.earningsCard, { backgroundColor: theme.colors.primaryContainer }]}>
          <View style={styles.earningsContent}>
            <Text style={[styles.earningsLabel, { color: theme.colors.onPrimaryContainer }]}>
              Today's Earnings
            </Text>
            <Text style={[styles.earningsValue, { color: theme.colors.onPrimaryContainer }]}>
              {driver.todayEarnings.toFixed(2)} EGP
            </Text>
          </View>
        </Card>

        {/* Active Delivery */}
        {driver.activeDelivery && (
          <Card
            style={[styles.activeDeliveryCard, { backgroundColor: theme.colors.surface }]}
            onPress={() => {
              stackNavigation?.navigate('activeDelivery', {
                orderId: driver.activeDelivery!.orderId,
              });
            }}
          >
            <View style={styles.activeDeliveryHeader}>
              <Icon source="package-variant" size={24} color={theme.colors.primary} />
              <View style={styles.activeDeliveryInfo}>
                <Text style={[styles.activeDeliveryLabel, { color: theme.colors.onSurface }]}>
                  Active Delivery
                </Text>
                <Text style={[styles.activeDeliveryOrder, { color: theme.colors.onSurfaceVariant }]}>
                  Order #{driver.activeDelivery.orderId}
                </Text>
              </View>
              <Icon source="chevron-right" size={20} color={theme.colors.onSurfaceVariant} />
            </View>
            <View style={styles.activeDeliveryDetails}>
              <View style={styles.activeDeliveryRow}>
                <Icon source="map-marker" size={16} color={theme.colors.primary} />
                <Text style={[styles.activeDeliveryText, { color: theme.colors.onSurfaceVariant }]}>
                  {driver.activeDelivery.customerAddress}
                </Text>
              </View>
              <View style={styles.activeDeliveryRow}>
                <Icon source="cash" size={16} color={theme.colors.primary} />
                <Text style={[styles.activeDeliveryFee, { color: theme.colors.primary }]}>
                  {driver.activeDelivery.deliveryFee.toFixed(2)} EGP
                </Text>
              </View>
            </View>
          </Card>
        )}

        {/* Stats Summary */}
        <View style={styles.statsContainer}>
          <StatsCard
            title="Total Deliveries"
            value={driver.totalDeliveries.toString()}
            icon="package-variant"
            style={styles.statCard}
          />
          <StatsCard
            title="Rating"
            value={driver.rating.toFixed(1)}
            icon="star"
            style={styles.statCard}
          />
          <StatsCard
            title="Available Balance"
            value={`${driver.availableBalance.toFixed(2)} EGP`}
            icon="wallet"
            style={styles.statCard}
          />
        </View>

        {/* Available Orders */}
        <View style={styles.ordersSection}>
          <View style={styles.ordersHeader}>
            <Text style={[styles.ordersTitle, { color: theme.colors.onSurface }]}>
              Available Orders
            </Text>
            <Text style={[styles.ordersCount, { color: theme.colors.onSurfaceVariant }]}>
              {driver.availableOrders.length} {driver.availableOrders.length === 1 ? 'order' : 'orders'}
            </Text>
          </View>
          {driver.availableOrders.length === 0 ? (
            <EmptyState
              title="No orders available"
              message={
                isOnline
                  ? "Check back soon for delivery requests"
                  : "Go online to receive delivery requests"
              }
            />
          ) : (
            <FlatList
              data={driver.availableOrders}
              renderItem={renderAvailableOrder}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.ordersList}
            />
          )}
        </View>
      </ScrollContainer>
    </Screen>
  );
});

