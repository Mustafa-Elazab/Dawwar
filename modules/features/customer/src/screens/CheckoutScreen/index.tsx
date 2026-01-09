import { Screen, ScrollContainer, Button } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, FlatList } from 'react-native';
import { Icon, Card, RadioButton, TextInput } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { useNavigation } from '@react-navigation/native';
import type { CustomerStackScreenProps } from '../../navigation';
import { useCreateOrderApi } from '../../api';
import { clearCart, addOrder } from '../../store';
import { Toast } from 'toastify-react-native';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<CustomerStackScreenProps<'checkout'>['navigation']>();
  const dispatch = useAppDispatch();
  const cart = useAppSelector(state => state.cart);
  const [selectedAddressId, setSelectedAddressId] = React.useState<string | null>(null);
  const [specialInstructions, setSpecialInstructions] = React.useState('');
  const [paymentMethod, setPaymentMethod] = React.useState<'cash' | 'card' | 'wallet'>('cash');

  // Mock addresses - will be replaced with API
  const [addresses] = React.useState([
    {
      id: '1',
      label: 'Home',
      address: '123 Main Street, Cairo',
      latitude: 30.0444,
      longitude: 31.2357,
      isDefault: true,
    },
    {
      id: '2',
      label: 'Work',
      address: '456 Business District, Giza',
      latitude: 30.0131,
      longitude: 31.2089,
      isDefault: false,
    },
  ]);

  React.useEffect(() => {
    const defaultAddress = addresses.find(addr => addr.isDefault);
    if (defaultAddress) {
      setSelectedAddressId(defaultAddress.id);
    }
  }, []);

  const createOrderMutation = useCreateOrderApi({
    onSuccess: data => {
      Toast.show({
        type: 'success',
        text1: 'Order Placed',
        text2: 'Your order has been placed successfully',
      });
      dispatch(addOrder(data.order));
      dispatch(clearCart());
      navigation.replace('orderConfirmation', { orderId: data.order.id });
    },
    onError: error => {
      Toast.show({
        type: 'error',
        text1: 'Order Failed',
        text2: error?.errorMessage || 'Failed to place order. Please try again.',
      });
    },
  });

  const handlePlaceOrder = () => {
    if (!selectedAddressId) {
      Toast.show({
        type: 'error',
        text1: 'Address Required',
        text2: 'Please select a delivery address',
      });
      return;
    }

    if (!cart.businessId) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Invalid cart. Please try again.',
      });
      return;
    }

    const selectedAddress = addresses.find(addr => addr.id === selectedAddressId);
    if (!selectedAddress) return;

    createOrderMutation.mutate({
      body: {
        businessId: cart.businessId,
        items: cart.items.map(item => ({
          itemId: item.itemId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          options: item.options,
          notes: item.notes,
          isFreeForm: item.isFreeForm,
          freeFormText: item.freeFormText,
          freeFormAudioUri: item.freeFormAudioUri,
        })),
        addressId: selectedAddressId,
        specialInstructions: specialInstructions || undefined,
        paymentMethod,
      },
    });
  };

  const renderAddress = ({ item }: { item: typeof addresses[0] }) => (
    <TouchableOpacity
      onPress={() => setSelectedAddressId(item.id)}
      style={[
        styles.addressCard,
        selectedAddressId === item.id && { borderColor: theme.colors.primary, borderWidth: 2 },
        { backgroundColor: theme.colors.surface },
      ]}
    >
      <RadioButton
        value={item.id}
        status={selectedAddressId === item.id ? 'checked' : 'unchecked'}
        onPress={() => setSelectedAddressId(item.id)}
      />
      <View style={styles.addressContent}>
        <View style={styles.addressHeader}>
          <Text style={[styles.addressLabel, { color: theme.colors.onSurface }]}>
            {item.label}
          </Text>
          {item.isDefault && (
            <View style={[styles.defaultBadge, { backgroundColor: theme.colors.primaryContainer }]}>
              <Text style={[styles.defaultText, { color: theme.colors.onPrimaryContainer }]}>
                Default
              </Text>
            </View>
          )}
        </View>
        <Text style={[styles.addressText, { color: theme.colors.onSurfaceVariant }]}>
          {item.address}
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => navigation.navigate('editAddress', { addressId: item.id })}
      >
        <Icon source="pencil" size={20} color={theme.colors.primary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon source="arrow-left" size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>Checkout</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Address Selection */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              Delivery Address
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('addAddress')}>
              <Icon source="plus" size={20} color={theme.colors.primary} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={addresses}
            renderItem={renderAddress}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
        </View>

        {/* Special Instructions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Special Instructions
          </Text>
          <TextInput
            mode="outlined"
            placeholder="Add any special instructions for delivery..."
            value={specialInstructions}
            onChangeText={setSpecialInstructions}
            multiline
            numberOfLines={3}
            style={styles.instructionsInput}
          />
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Payment Method
          </Text>
          <RadioButton.Group
            onValueChange={value => setPaymentMethod(value as 'cash' | 'card' | 'wallet')}
            value={paymentMethod}
          >
            <TouchableOpacity
              style={styles.paymentOption}
              onPress={() => setPaymentMethod('cash')}
            >
              <RadioButton value="cash" />
              <Icon source="cash" size={24} color={theme.colors.onSurface} />
              <Text style={[styles.paymentLabel, { color: theme.colors.onSurface }]}>
                Cash on Delivery
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.paymentOption}
              onPress={() => setPaymentMethod('card')}
            >
              <RadioButton value="card" />
              <Icon source="credit-card" size={24} color={theme.colors.onSurface} />
              <Text style={[styles.paymentLabel, { color: theme.colors.onSurface }]}>
                Credit/Debit Card
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.paymentOption}
              onPress={() => setPaymentMethod('wallet')}
            >
              <RadioButton value="wallet" />
              <Icon source="wallet" size={24} color={theme.colors.onSurface} />
              <Text style={[styles.paymentLabel, { color: theme.colors.onSurface }]}>
                Digital Wallet
              </Text>
            </TouchableOpacity>
          </RadioButton.Group>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Order Summary
          </Text>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>
              Subtotal
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.onSurface }]}>
              {cart.subtotal.toFixed(2)} EGP
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>
              Delivery Fee
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.onSurface }]}>
              {cart.deliveryFee.toFixed(2)} EGP
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>
              Tax
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.onSurface }]}>
              {cart.tax.toFixed(2)} EGP
            </Text>
          </View>
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={[styles.totalLabel, { color: theme.colors.onSurface }]}>Total</Text>
            <Text style={[styles.totalValue, { color: theme.colors.primary }]}>
              {cart.total.toFixed(2)} EGP
            </Text>
          </View>
        </View>

        <Button
          mode="contained"
          onPress={handlePlaceOrder}
          loading={createOrderMutation.isPending}
          disabled={createOrderMutation.isPending}
          style={styles.placeOrderButton}
          icon="check"
        >
          Place Order
        </Button>
      </ScrollContainer>
    </Screen>
  );
});


