import { Screen, ScrollContainer, StatusBadge } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { Icon, Card } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { CustomerStackScreenProps } from '../../navigation';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { updateOrderStatus, updateOrderDriverLocation } from '../../store';
import { useOrderWebSocket } from '../../utils/websocket';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const route = useRoute<CustomerStackScreenProps<'orderTracking'>['route']>();
  const navigation = useNavigation<CustomerStackScreenProps<'orderTracking'>['navigation']>();
  const { orderId } = route.params;
  const dispatch = useAppDispatch();
  
  const orders = useAppSelector(state => [...state.order.activeOrders, ...state.order.pastOrders]);
  const order = orders.find(o => o.id === orderId);
  const accessToken = useAppSelector(state => state.auth.accessToken);

  // Connect to WebSocket for real-time updates
  useOrderWebSocket(accessToken);

  // Mock real-time updates (fallback if WebSocket is not available)
  React.useEffect(() => {
    if (!order || order.status === 'delivered' || order.status === 'cancelled') return;

    const statuses: Array<'pending' | 'confirmed' | 'preparing' | 'ready' | 'on_the_way' | 'delivered'> = [
      'pending',
      'confirmed',
      'preparing',
      'ready',
      'on_the_way',
      'delivered',
    ];
    const currentIndex = statuses.indexOf(order.status);
    
    if (currentIndex < statuses.length - 1) {
      const timer = setTimeout(() => {
        const nextStatus = statuses[currentIndex + 1];
        dispatch(
          updateOrderStatus({
            orderId: order.id,
            status: nextStatus,
            timestamp: new Date().toISOString(),
            message: `Order ${nextStatus}`,
          }),
        );
      }, 10000); // Update every 10 seconds for demo

      return () => clearTimeout(timer);
    }
  }, [order, dispatch]);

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

  const statusSteps = [
    { status: 'pending' as const, label: 'Order Placed', icon: 'receipt' },
    { status: 'confirmed' as const, label: 'Confirmed', icon: 'check-circle' },
    { status: 'preparing' as const, label: 'Preparing', icon: 'chef-hat' },
    { status: 'ready' as const, label: 'Ready', icon: 'check-circle-outline' },
    { status: 'on_the_way' as const, label: 'On the Way', icon: 'truck-delivery' },
    { status: 'delivered' as const, label: 'Delivered', icon: 'package-variant' },
  ];

  const currentStepIndex = statusSteps.findIndex(step => step.status === order.status);
  const isCompleted = (index: number) => index <= currentStepIndex;
  const isCurrent = (index: number) => index === currentStepIndex;

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>
            Order #{order.id}
          </Text>
          <StatusBadge status={order.status} />
        </View>

        {/* Estimated Delivery */}
        <Card style={[styles.etaCard, { backgroundColor: theme.colors.primaryContainer }]}>
          <View style={styles.etaContent}>
            <Icon source="clock-outline" size={24} color={theme.colors.primary} />
            <View style={styles.etaText}>
              <Text style={[styles.etaLabel, { color: theme.colors.onPrimaryContainer }]}>
                Estimated Delivery
              </Text>
              <Text style={[styles.etaValue, { color: theme.colors.onPrimaryContainer }]}>
                {order.estimatedDeliveryTime
                  ? new Date(order.estimatedDeliveryTime).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : '45 minutes'}
              </Text>
            </View>
          </View>
        </Card>

        {/* Status Timeline */}
        <Card style={[styles.timelineCard, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.timelineTitle, { color: theme.colors.onSurface }]}>
            Order Status
          </Text>
          <View style={styles.timeline}>
            {statusSteps.map((step, index) => {
              const completed = isCompleted(index);
              const current = isCurrent(index);
              
              return (
                <View key={step.status} style={styles.timelineStep}>
                  <View style={styles.timelineLineContainer}>
                    {index > 0 && (
                      <View
                        style={[
                          styles.timelineLine,
                          completed && { backgroundColor: theme.colors.primary },
                          { backgroundColor: theme.colors.outline },
                        ]}
                      />
                    )}
                    <View
                      style={[
                        styles.timelineIcon,
                        completed && { backgroundColor: theme.colors.primary },
                        current && { backgroundColor: theme.colors.primary },
                        { backgroundColor: theme.colors.outline },
                      ]}
                    >
                      <Icon
                        source={step.icon}
                        size={20}
                        color={completed ? theme.colors.onPrimary : theme.colors.onSurfaceVariant}
                      />
                    </View>
                  </View>
                  <View style={styles.timelineContent}>
                    <Text
                      style={[
                        styles.timelineLabel,
                        completed && { color: theme.colors.onSurface },
                        { color: theme.colors.onSurfaceVariant },
                      ]}
                    >
                      {step.label}
                    </Text>
                    {order.statusHistory.find(h => h.status === step.status) && (
                      <Text style={[styles.timelineTime, { color: theme.colors.onSurfaceVariant }]}>
                        {new Date(
                          order.statusHistory.find(h => h.status === step.status)!.timestamp,
                        ).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                      </Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </Card>

        {/* Business Info */}
        <Card style={[styles.infoCard, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.infoRow}>
            <Icon source="store" size={20} color={theme.colors.primary} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                Business
              </Text>
              <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                {order.businessName}
              </Text>
            </View>
          </View>
          {order.businessPhone && (
            <View style={styles.infoRow}>
              <Icon source="phone" size={20} color={theme.colors.primary} />
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Phone
                </Text>
                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                  {order.businessPhone}
                </Text>
              </View>
            </View>
          )}
        </Card>

        {/* Driver Info */}
        {order.driverName && (
          <Card style={[styles.infoCard, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.infoRow}>
              <Icon source="account" size={20} color={theme.colors.primary} />
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                  Driver
                </Text>
                <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                  {order.driverName}
                </Text>
                {order.driverPhone && (
                  <Text style={[styles.infoSubValue, { color: theme.colors.onSurfaceVariant }]}>
                    {order.driverPhone}
                  </Text>
                )}
              </View>
            </View>
          </Card>
        )}

        {/* Map Placeholder */}
        <Card style={[styles.mapCard, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.mapPlaceholder}>
            <Icon source="map" size={48} color={theme.colors.outline} />
            <Text style={[styles.mapText, { color: theme.colors.onSurfaceVariant }]}>
              Live tracking map will be displayed here
            </Text>
          </View>
        </Card>
      </ScrollContainer>
    </Screen>
  );
});

