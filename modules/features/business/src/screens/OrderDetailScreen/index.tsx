import { Screen, ScrollContainer, Button, StatusBadge, VoiceRecorder } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Linking, Alert, FlatList, ScrollView } from 'react-native';
import { Icon, Card, TextInput, Divider, Dialog, Portal, RadioButton } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { BusinessStackScreenProps } from '../../navigation';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { updateOrder } from '../../store';
import { Toast } from 'toastify-react-native';
import styles from './styles';

const REJECTION_REASONS = [
  'Out of stock',
  'Too busy',
  'Outside delivery area',
  'Other',
];

export default React.memo(() => {
  const theme = useAppTheme();
  const route = useRoute<BusinessStackScreenProps<'orderDetail'>['route']>();
  const navigation = useNavigation<BusinessStackScreenProps<'orderDetail'>['navigation']>();
  const { orderId } = route.params;
  const dispatch = useAppDispatch();
  const order = useAppSelector(state =>
    state.business.orders.find(o => o.orderId === orderId),
  );
  const [rejectionDialogVisible, setRejectionDialogVisible] = React.useState(false);
  const [selectedReason, setSelectedReason] = React.useState('');
  const [customReason, setCustomReason] = React.useState('');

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

  const handleCallCustomer = () => {
    Linking.openURL(`tel:${order.customerPhone}`).catch(() => {
      Alert.alert('Error', 'Unable to make phone call');
    });
  };

  const handleAcceptOrder = () => {
    dispatch(
      updateOrder({
        ...order,
        status: 'accepted',
      }),
    );
    Toast.show({
      type: 'success',
      text1: 'Order Accepted',
      text2: 'Order has been accepted successfully',
    });
    navigation.goBack();
  };

  const handleRejectOrder = () => {
    if (!selectedReason || (selectedReason === 'Other' && !customReason.trim())) {
      Toast.show({
        type: 'error',
        text1: 'Reason Required',
        text2: 'Please select a reason for rejection',
      });
      return;
    }

    const reason = selectedReason === 'Other' ? customReason : selectedReason;
    dispatch(
      updateOrder({
        ...order,
        status: 'cancelled',
        rejectionReason: reason,
      }),
    );
    Toast.show({
      type: 'info',
      text1: 'Order Rejected',
      text2: 'Order has been rejected',
    });
    setRejectionDialogVisible(false);
    navigation.goBack();
  };

  const renderOrderItems = () => {
    if (order.orderType === 'items' && order.orderContent.items) {
      return (
        <View style={styles.itemsContainer}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Order Items
          </Text>
          {order.orderContent.items.map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <Text style={[styles.itemName, { color: theme.colors.onSurface }]}>
                {item.quantity}x {item.name}
              </Text>
              {item.options && item.options.length > 0 && (
                <Text style={[styles.itemOptions, { color: theme.colors.onSurfaceVariant }]}>
                  {item.options.join(', ')}
                </Text>
              )}
              <Text style={[styles.itemPrice, { color: theme.colors.onSurface }]}>
                {(item.price * item.quantity).toFixed(2)} EGP
              </Text>
            </View>
          ))}
        </View>
      );
    } else if (order.orderType === 'text' && order.orderContent.text) {
      return (
        <View style={styles.textOrderContainer}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Order Text
          </Text>
          <Text style={[styles.orderText, { color: theme.colors.onSurface }]}>
            {order.orderContent.text}
          </Text>
        </View>
      );
    } else if (order.orderType === 'voice' && order.orderContent.voiceUrl) {
      return (
        <View style={styles.voiceOrderContainer}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Voice Order
          </Text>
          <VoiceRecorder
            audioUri={order.orderContent.voiceUrl}
            readonly
            style={styles.voicePlayer}
          />
        </View>
      );
    }
    return null;
  };

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon source="arrow-left" size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>
            Order #{order.orderId}
          </Text>
          <View style={{ width: 24 }} />
        </View>

        <StatusBadge status={order.status} style={styles.statusBadge} />

        {/* Customer Info */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.cardHeader}>
            <Icon source="account" size={24} color={theme.colors.primary} />
            <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
              Customer Information
            </Text>
          </View>
          <Text style={[styles.customerName, { color: theme.colors.onSurface }]}>
            {order.customerName}
          </Text>
          <TouchableOpacity onPress={handleCallCustomer} style={styles.phoneRow}>
            <Icon source="phone" size={20} color={theme.colors.primary} />
            <Text style={[styles.phone, { color: theme.colors.primary }]}>
              {order.customerPhone}
            </Text>
          </TouchableOpacity>
        </Card>

        {/* Delivery Address */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.cardHeader}>
            <Icon source="map-marker" size={24} color={theme.colors.primary} />
            <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
              Delivery Address
            </Text>
          </View>
          <Text style={[styles.address, { color: theme.colors.onSurface }]}>
            {order.deliveryAddress}
          </Text>
        </Card>

        {/* Order Content */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          {renderOrderItems()}
        </Card>

        {/* Order Summary */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>
              Subtotal
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.onSurface }]}>
              {(order.total - (order.deliveryFee || 0)).toFixed(2)} EGP
            </Text>
          </View>
          {order.deliveryFee && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>
                Delivery Fee
              </Text>
              <Text style={[styles.summaryValue, { color: theme.colors.onSurface }]}>
                {order.deliveryFee.toFixed(2)} EGP
              </Text>
            </View>
          )}
          <Divider style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={[styles.totalLabel, { color: theme.colors.onSurface }]}>
              Total
            </Text>
            <Text style={[styles.totalValue, { color: theme.colors.primary }]}>
              {order.total.toFixed(2)} EGP
            </Text>
          </View>
        </Card>

        {/* Special Instructions */}
        {order.specialInstructions && (
          <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
              Special Instructions
            </Text>
            <Text style={[styles.instructions, { color: theme.colors.onSurfaceVariant }]}>
              {order.specialInstructions}
            </Text>
          </Card>
        )}

        {/* Actions */}
        {order.status === 'pending' && (
          <View style={styles.actions}>
            <Button
              mode="outlined"
              onPress={() => setRejectionDialogVisible(true)}
              style={[styles.actionButton, { borderColor: theme.colors.error }]}
              textColor={theme.colors.error}
              icon="close-circle"
            >
              Reject
            </Button>
            <Button
              mode="contained"
              onPress={handleAcceptOrder}
              style={styles.actionButton}
              icon="check-circle"
            >
              Accept
            </Button>
          </View>
        )}

        {/* Rejection Dialog */}
        <Dialog
          visible={rejectionDialogVisible}
          onDismiss={() => setRejectionDialogVisible(false)}
          style={styles.dialog}
        >
          <Dialog.Title>Reject Order</Dialog.Title>
          <Dialog.Content>
            <Text style={[styles.dialogText, { color: theme.colors.onSurfaceVariant }]}>
              Please select a reason for rejecting this order:
            </Text>
            <RadioButton.Group
              onValueChange={setSelectedReason}
              value={selectedReason}
            >
              {REJECTION_REASONS.map(reason => (
                <RadioButton.Item
                  key={reason}
                  label={reason}
                  value={reason}
                  labelStyle={{ color: theme.colors.onSurface }}
                />
              ))}
            </RadioButton.Group>
            {selectedReason === 'Other' && (
              <TextInput
                mode="outlined"
                label="Reason"
                placeholder="Enter reason..."
                value={customReason}
                onChangeText={setCustomReason}
                style={styles.reasonInput}
                multiline
                numberOfLines={3}
              />
            )}
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setRejectionDialogVisible(false)}>Cancel</Button>
            <Button onPress={handleRejectOrder} textColor={theme.colors.error}>
              Reject
            </Button>
          </Dialog.Actions>
        </Dialog>
      </ScrollContainer>
    </Screen>
  );
});

