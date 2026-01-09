import { Screen, ScrollContainer, Button } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity, Image } from 'react-native';
import { Icon, Card, Divider } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { useNavigation } from '@react-navigation/native';
import type { CustomerStackScreenProps } from '../../navigation';
import { removeFromCart, updateCartItemQuantity } from '../../store';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<CustomerStackScreenProps<'cart'>['navigation']>();
  const dispatch = useAppDispatch();
  const cart = useAppSelector(state => state.cart);

  const handleRemoveItem = (itemId: string) => {
    dispatch(removeFromCart(itemId));
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    dispatch(updateCartItemQuantity({ id: itemId, quantity }));
  };

  const handleCheckout = () => {
    if (cart.items.length > 0) {
      navigation.navigate('checkout');
    }
  };

  const renderCartItem = ({ item }: { item: typeof cart.items[0] }) => {
    const itemTotal = (item.price + (item.options?.reduce((sum, opt) => sum + (opt.price || 0), 0) || 0)) * item.quantity;

    return (
      <Card style={[styles.cartItem, { backgroundColor: theme.colors.surface }]}>
        {item.image && (
          <Image source={{ uri: item.image }} style={styles.itemImage} />
        )}
        <View style={styles.itemContent}>
          <View style={styles.itemHeader}>
            <Text style={[styles.itemName, { color: theme.colors.onSurface }]}>{item.name}</Text>
            <TouchableOpacity onPress={() => handleRemoveItem(item.id)}>
              <Icon source="close" size={20} color={theme.colors.error} />
            </TouchableOpacity>
          </View>
          
          {item.options && item.options.length > 0 && (
            <View style={styles.optionsContainer}>
              {item.options.map(option => (
                <Text key={option.id} style={[styles.optionText, { color: theme.colors.onSurfaceVariant }]}>
                  {option.name}: {option.value}
                  {option.price && ` (+${option.price} EGP)`}
                </Text>
              ))}
            </View>
          )}

          {item.notes && (
            <Text style={[styles.notesText, { color: theme.colors.onSurfaceVariant }]}>
              Notes: {item.notes}
            </Text>
          )}

          <View style={styles.itemFooter}>
            <View style={styles.quantityControls}>
              <TouchableOpacity
                style={[styles.quantityButton, { borderColor: theme.colors.outline }]}
                onPress={() => handleUpdateQuantity(item.id, item.quantity - 1)}
              >
                <Icon source="minus" size={16} color={theme.colors.onSurface} />
              </TouchableOpacity>
              <Text style={[styles.quantityValue, { color: theme.colors.onSurface }]}>
                {item.quantity}
              </Text>
              <TouchableOpacity
                style={[styles.quantityButton, { borderColor: theme.colors.outline }]}
                onPress={() => handleUpdateQuantity(item.id, item.quantity + 1)}
              >
                <Icon source="plus" size={16} color={theme.colors.onSurface} />
              </TouchableOpacity>
            </View>
            <Text style={[styles.itemPrice, { color: theme.colors.primary }]}>
              {itemTotal.toFixed(2)} EGP
            </Text>
          </View>
        </View>
      </Card>
    );
  };

  if (cart.items.length === 0) {
    return (
      <Screen>
        <ScrollContainer style={styles.emptyContainer}>
          <Icon source="cart-off" size={64} color={theme.colors.outline} />
          <Text style={[styles.emptyText, { color: theme.colors.onSurfaceVariant }]}>
            Your cart is empty
          </Text>
          <Button
            mode="outlined"
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            Continue Shopping
          </Button>
        </ScrollContainer>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>Cart</Text>
          <Text style={[styles.itemCount, { color: theme.colors.onSurfaceVariant }]}>
            {cart.items.length} {cart.items.length === 1 ? 'item' : 'items'}
          </Text>
        </View>

        <FlatList
          data={cart.items}
          renderItem={renderCartItem}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />

        <Divider style={styles.divider} />

        <View style={styles.summary}>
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
              Tax (14%)
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.onSurface }]}>
              {cart.tax.toFixed(2)} EGP
            </Text>
          </View>
          <Divider style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={[styles.totalLabel, { color: theme.colors.onSurface }]}>Total</Text>
            <Text style={[styles.totalValue, { color: theme.colors.primary }]}>
              {cart.total.toFixed(2)} EGP
            </Text>
          </View>
        </View>

        <Button
          mode="contained"
          onPress={handleCheckout}
          style={styles.checkoutButton}
          icon="arrow-forward"
        >
          Proceed to Checkout
        </Button>
      </ScrollContainer>
    </Screen>
  );
});


