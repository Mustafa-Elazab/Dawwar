import { Screen, ScrollContainer, StatusBadge, Button, Rating } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, FlatList } from 'react-native';
import { Icon, Card, Divider } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { CustomerStackScreenProps } from '../../navigation';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { addToCart } from '../../store';
import { Toast } from 'toastify-react-native';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const route = useRoute<CustomerStackScreenProps<'orderDetail'>['route']>();
  const navigation = useNavigation<CustomerStackScreenProps<'orderDetail'>['navigation']>();
  const { orderId } = route.params;
  const dispatch = useAppDispatch();
  
  const orders = useAppSelector(state => [...state.order.activeOrders, ...state.order.pastOrders]);
  const order = orders.find(o => o.id === orderId);
  const [rating, setRating] = React.useState(0);
  const [review, setReview] = React.useState('');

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

  const handleReorder = () => {
    // Add all items from order to cart
    order.items.forEach(item => {
      dispatch(
        addToCart({
          id: `${item.id}-${Date.now()}`,
          businessId: order.businessId,
          businessName: order.businessName,
          itemId: item.itemId,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
          options: item.options,
          notes: item.notes,
          isFreeForm: item.isFreeForm,
          freeFormText: item.freeFormText,
          freeFormAudioUri: item.freeFormAudioUri,
        }),
      );
    });

    Toast.show({
      type: 'success',
      text1: 'Items Added to Cart',
      text2: 'All items from this order have been added to your cart',
    });

    navigation.navigate('cart');
  };

  const handleSubmitReview = () => {
    if (rating === 0) {
      Toast.show({
        type: 'error',
        text1: 'Rating Required',
        text2: 'Please provide a rating',
      });
      return;
    }

    // TODO: Submit review to API
    Toast.show({
      type: 'success',
      text1: 'Review Submitted',
      text2: 'Thank you for your feedback!',
    });
  };

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>
            Order #{order.id}
          </Text>
          <StatusBadge status={order.status} />
        </View>

        {/* Business Info */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.businessRow}>
            {order.businessImage && (
              <View style={styles.businessImageContainer}>
                <Icon source="store" size={32} color={theme.colors.primary} />
              </View>
            )}
            <View style={styles.businessInfo}>
              <Text style={[styles.businessName, { color: theme.colors.onSurface }]}>
                {order.businessName}
              </Text>
              {order.businessPhone && (
                <Text style={[styles.businessPhone, { color: theme.colors.onSurfaceVariant }]}>
                  {order.businessPhone}
                </Text>
              )}
            </View>
          </View>
        </Card>

        {/* Order Items */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Items</Text>
          <FlatList
            data={order.items}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            renderItem={({ item }) => (
              <View style={styles.itemRow}>
                <View style={styles.itemInfo}>
                  <Text style={[styles.itemName, { color: theme.colors.onSurface }]}>
                    {item.name}
                  </Text>
                  {item.options && item.options.length > 0 && (
                    <View style={styles.optionsContainer}>
                      {item.options.map(opt => (
                        <Text
                          key={opt.id}
                          style={[styles.optionText, { color: theme.colors.onSurfaceVariant }]}
                        >
                          {opt.name}: {opt.value}
                        </Text>
                      ))}
                    </View>
                  )}
                  {item.notes && (
                    <Text style={[styles.notesText, { color: theme.colors.onSurfaceVariant }]}>
                      Notes: {item.notes}
                    </Text>
                  )}
                </View>
                <View style={styles.itemQuantity}>
                  <Text style={[styles.quantityText, { color: theme.colors.onSurfaceVariant }]}>
                    x{item.quantity}
                  </Text>
                  <Text style={[styles.itemPrice, { color: theme.colors.onSurface }]}>
                    {(item.price * item.quantity).toFixed(2)} EGP
                  </Text>
                </View>
              </View>
            )}
            ItemSeparatorComponent={() => <Divider style={styles.divider} />}
            scrollEnabled={false}
          />
        </Card>

        {/* Order Summary */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Order Summary
          </Text>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>
              Subtotal
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.onSurface }]}>
              {order.subtotal.toFixed(2)} EGP
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>
              Delivery Fee
            </Text>
            <Text style={[styles.summaryValue, { color: theme.colors.onSurface }]}>
              {order.deliveryFee.toFixed(2)} EGP
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>Tax</Text>
            <Text style={[styles.summaryValue, { color: theme.colors.onSurface }]}>
              {order.tax.toFixed(2)} EGP
            </Text>
          </View>
          <Divider style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={[styles.totalLabel, { color: theme.colors.onSurface }]}>Total</Text>
            <Text style={[styles.totalValue, { color: theme.colors.primary }]}>
              {order.total.toFixed(2)} EGP
            </Text>
          </View>
        </Card>

        {/* Delivery Address */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.addressRow}>
            <Icon source="map-marker" size={20} color={theme.colors.primary} />
            <View style={styles.addressContent}>
              <Text style={[styles.addressLabel, { color: theme.colors.onSurface }]}>
                {order.address.label}
              </Text>
              <Text style={[styles.addressText, { color: theme.colors.onSurfaceVariant }]}>
                {order.address.address}
              </Text>
            </View>
          </View>
        </Card>

        {/* Reorder Button */}
        {order.status === 'delivered' && (
          <Button
            mode="outlined"
            onPress={handleReorder}
            style={styles.reorderButton}
            icon="cart-plus"
          >
            Reorder
          </Button>
        )}

        {/* Rating & Review */}
        {order.status === 'delivered' && (
          <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              Rate Your Experience
            </Text>
            <Rating rating={rating} onRatingChange={setRating} size={32} />
            <Button
              mode="contained"
              onPress={handleSubmitReview}
              style={styles.submitReviewButton}
              disabled={rating === 0}
            >
              Submit Review
            </Button>
          </Card>
        )}

        {/* Track Order Button */}
        {order.status !== 'delivered' && order.status !== 'cancelled' && (
          <Button
            mode="contained"
            onPress={() => navigation.navigate('orderTracking', { orderId: order.id })}
            style={styles.trackButton}
            icon="map-marker-path"
          >
            Track Order
          </Button>
        )}
      </ScrollContainer>
    </Screen>
  );
});


