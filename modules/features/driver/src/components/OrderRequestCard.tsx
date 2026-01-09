import { Button } from '@modules/components';
import { Card } from 'react-native-paper';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-paper';
import type { AvailableOrder } from '../store/driver.types';
import styles from './OrderRequestCard.styles';

interface OrderRequestCardProps {
  order: AvailableOrder;
  onAccept: () => void;
  onReject: () => void;
}

export default React.memo<OrderRequestCardProps>(({ order, onAccept, onReject }) => {
  const theme = useAppTheme();
  const [timeLeft, setTimeLeft] = React.useState(0);

  React.useEffect(() => {
    const calculateTimeLeft = () => {
      const expiresAt = new Date(order.expiresAt);
      const now = new Date();
      const diff = Math.max(0, Math.floor((expiresAt.getTime() - now.getTime()) / 1000));
      setTimeLeft(diff);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [order.expiresAt]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (timeLeft <= 0) {
    return null; // Order expired
  }

  return (
    <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <View style={styles.businessInfo}>
          <Icon source="store" size={20} color={theme.colors.primary} />
          <View style={styles.businessText}>
            <Text style={[styles.businessName, { color: theme.colors.onSurface }]}>
              {order.businessName}
            </Text>
            <Text style={[styles.businessAddress, { color: theme.colors.onSurfaceVariant }]}>
              {order.businessAddress}
            </Text>
          </View>
        </View>
        <View style={[styles.timerBadge, { backgroundColor: theme.colors.errorContainer }]}>
          <Icon source="timer" size={16} color={theme.colors.onErrorContainer} />
          <Text style={[styles.timerText, { color: theme.colors.onErrorContainer }]}>
            {formatTime(timeLeft)}
          </Text>
        </View>
      </View>

      <View style={styles.customerSection}>
        <Icon source="map-marker" size={16} color={theme.colors.primary} />
        <View style={styles.customerInfo}>
          <Text style={[styles.customerLabel, { color: theme.colors.onSurfaceVariant }]}>
            Deliver to
          </Text>
          <Text style={[styles.customerName, { color: theme.colors.onSurface }]}>
            {order.customerName}
          </Text>
          <Text style={[styles.customerAddress, { color: theme.colors.onSurfaceVariant }]}>
            {order.customerAddress}
          </Text>
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Icon source="routes" size={16} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.detailText, { color: theme.colors.onSurfaceVariant }]}>
            {order.distance.toFixed(1)} km
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Icon source="clock-outline" size={16} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.detailText, { color: theme.colors.onSurfaceVariant }]}>
            ~{order.estimatedDeliveryTime} min
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Icon source="package-variant" size={16} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.detailText, { color: theme.colors.onSurfaceVariant }]}>
            {order.itemsCount} {order.itemsCount === 1 ? 'item' : 'items'}
          </Text>
        </View>
      </View>

      {order.specialInstructions && (
        <View style={styles.instructions}>
          <Icon source="note-text" size={16} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.instructionsText, { color: theme.colors.onSurfaceVariant }]}>
            {order.specialInstructions}
          </Text>
        </View>
      )}

      <View style={styles.footer}>
        <View style={styles.feeContainer}>
          <Text style={[styles.feeLabel, { color: theme.colors.onSurfaceVariant }]}>
            Delivery Fee
          </Text>
          <Text style={[styles.feeValue, { color: theme.colors.primary }]}>
            {order.deliveryFee.toFixed(2)} EGP
          </Text>
        </View>
        <View style={styles.actions}>
          <Button
            mode="outlined"
            onPress={onReject}
            style={styles.rejectButton}
            textColor={theme.colors.error}
          >
            Reject
          </Button>
          <Button
            mode="contained"
            onPress={onAccept}
            style={styles.acceptButton}
            icon="check"
          >
            Accept
          </Button>
        </View>
      </View>
    </Card>
  );
});


