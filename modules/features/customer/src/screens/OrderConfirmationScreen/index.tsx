import { Screen, ScrollContainer, Button } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { CustomerStackScreenProps } from '../../navigation';
import { useAppSelector } from '@modules/store';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const route = useRoute<CustomerStackScreenProps<'orderConfirmation'>['route']>();
  const navigation = useNavigation<CustomerStackScreenProps<'orderConfirmation'>['navigation']>();
  const { orderId } = route.params;
  
  const orders = useAppSelector(state => [...state.order.activeOrders, ...state.order.pastOrders]);
  const order = orders.find(o => o.id === orderId);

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
        <View style={styles.successContainer}>
          <View style={[styles.iconContainer, { backgroundColor: theme.colors.primaryContainer }]}>
            <Icon source="check-circle" size={64} color={theme.colors.primary} />
          </View>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>
            Order Confirmed!
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
            Your order #{order.id} has been placed successfully
          </Text>
        </View>

        <View style={[styles.infoCard, { backgroundColor: theme.colors.surface }]}>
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
          <View style={styles.infoRow}>
            <Icon source="map-marker" size={20} color={theme.colors.primary} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                Delivery Address
              </Text>
              <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                {order.address.address}
              </Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Icon source="clock-outline" size={20} color={theme.colors.primary} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                Estimated Delivery
              </Text>
              <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
                {order.estimatedDeliveryTime
                  ? new Date(order.estimatedDeliveryTime).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : '45 minutes'}
              </Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Icon source="cash" size={20} color={theme.colors.primary} />
            <View style={styles.infoContent}>
              <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
                Total Amount
              </Text>
              <Text style={[styles.infoValue, { color: theme.colors.primary }]}>
                {order.total.toFixed(2)} EGP
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.actionsContainer}>
          <Button
            mode="contained"
            onPress={() => navigation.navigate('orderTracking', { orderId: order.id })}
            style={styles.trackButton}
            icon="map-marker-path"
          >
            Track Order
          </Button>
          <Button
            mode="outlined"
            onPress={() => navigation.navigate('customerTabs', { screen: 'home' })}
            style={styles.homeButton}
          >
            Back to Home
          </Button>
        </View>
      </ScrollContainer>
    </Screen>
  );
});


