import { Button } from 'react-native-paper';
import { useAppDispatch, useAppSelector } from '@modules/store';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-paper';
import { addToCart, updateCartItemQuantity } from '../store';
import type { CartItem, CartItemOption } from '../store/cart.types';
import type { BusinessItem, OptionChoice } from '../api/types';

interface AddToCartButtonProps {
  businessId: string;
  businessName: string;
  item: BusinessItem;
  onAdded?: () => void;
}

export default React.memo<AddToCartButtonProps>(({ businessId, businessName, item, onAdded }) => {
  const theme = useAppTheme();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(state => state.cart.items);
  const [quantity, setQuantity] = React.useState(1);
  const [selectedOptions, setSelectedOptions] = React.useState<Record<string, string>>({});
  const [notes, setNotes] = React.useState('');

  // Check if item already in cart
  const existingCartItem = React.useMemo(() => {
    return cartItems.find(
      cartItem =>
        cartItem.itemId === item.id &&
        cartItem.businessId === businessId &&
        JSON.stringify(cartItem.options) === JSON.stringify(
          Object.entries(selectedOptions).map(([optionId, choiceId]) => {
            const option = item.options?.find(opt => opt.id === optionId);
            const choice = option?.choices.find(ch => ch.id === choiceId);
            return {
              id: optionId,
              name: option?.name || '',
              value: choice?.name || '',
              price: choice?.price,
            };
          }),
        ),
    );
  }, [cartItems, item.id, businessId, selectedOptions]);

  const handleAddToCart = () => {
    const cartOptions: CartItemOption[] = Object.entries(selectedOptions).map(([optionId, choiceId]) => {
      const option = item.options?.find(opt => opt.id === optionId);
      const choice = option?.choices.find(ch => ch.id === choiceId);
      return {
        id: optionId,
        name: option?.name || '',
        value: choice?.name || '',
        price: choice?.price,
      };
    });

    const cartItem: CartItem = {
      id: existingCartItem?.id || `${item.id}-${Date.now()}`,
      businessId,
      businessName,
      itemId: item.id,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: existingCartItem ? existingCartItem.quantity + quantity : quantity,
      options: cartOptions.length > 0 ? cartOptions : undefined,
      notes: notes || undefined,
    };

    if (existingCartItem) {
      dispatch(updateCartItemQuantity({ id: existingCartItem.id, quantity: cartItem.quantity }));
    } else {
      dispatch(addToCart(cartItem));
    }

    onAdded?.();
    // Reset
    setQuantity(1);
    setSelectedOptions({});
    setNotes('');
  };

  const handleOptionSelect = (optionId: string, choiceId: string) => {
    const option = item.options?.find(opt => opt.id === optionId);
    if (option?.type === 'single') {
      setSelectedOptions(prev => ({ ...prev, [optionId]: choiceId }));
    } else {
      // Multiple selection
      setSelectedOptions(prev => {
        const current = prev[optionId]?.split(',') || [];
        const index = current.indexOf(choiceId);
        if (index >= 0) {
          current.splice(index, 1);
        } else {
          current.push(choiceId);
        }
        return { ...prev, [optionId]: current.join(',') };
      });
    }
  };

  const calculateItemPrice = () => {
    let total = item.price;
    Object.entries(selectedOptions).forEach(([optionId, choiceId]) => {
      const option = item.options?.find(opt => opt.id === optionId);
      if (option?.type === 'single') {
        const choice = option.choices.find(ch => ch.id === choiceId);
        if (choice?.price) {
          total += choice.price;
        }
      } else {
        // Multiple
        const choices = choiceId.split(',').map(id => {
          const opt = item.options?.find(o => o.id === optionId);
          return opt?.choices.find(ch => ch.id === id);
        });
        choices.forEach(choice => {
          if (choice?.price) {
            total += choice.price;
          }
        });
      }
    });
    return total * quantity;
  };

  return (
    <View style={styles.container}>
      {/* Options Selection */}
      {item.options && item.options.length > 0 && (
        <View style={styles.optionsContainer}>
          {item.options.map(option => (
            <View key={option.id} style={styles.optionGroup}>
              <Text style={[styles.optionLabel, { color: theme.colors.onSurface }]}>
                {option.name} {option.required && <Text style={{ color: theme.colors.error }}>*</Text>}
              </Text>
              <View style={styles.choicesContainer}>
                {option.choices.map(choice => {
                  const isSelected = option.type === 'single'
                    ? selectedOptions[option.id] === choice.id
                    : selectedOptions[option.id]?.split(',').includes(choice.id);
                  
                  return (
                    <TouchableOpacity
                      key={choice.id}
                      style={[
                        styles.choiceButton,
                        isSelected && { backgroundColor: theme.colors.primaryContainer },
                        { borderColor: theme.colors.outline },
                      ]}
                      onPress={() => handleOptionSelect(option.id, choice.id)}
                    >
                      <Text style={[styles.choiceText, { color: theme.colors.onSurface }]}>
                        {choice.name}
                        {choice.price && ` (+${choice.price} EGP)`}
                      </Text>
                      {isSelected && (
                        <Icon source="check" size={16} color={theme.colors.primary} />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Quantity Selector */}
      <View style={styles.quantityContainer}>
        <Text style={[styles.quantityLabel, { color: theme.colors.onSurface }]}>Quantity</Text>
        <View style={styles.quantityControls}>
          <TouchableOpacity
            style={[styles.quantityButton, { borderColor: theme.colors.outline }]}
            onPress={() => setQuantity(prev => Math.max(1, prev - 1))}
          >
            <Icon source="minus" size={20} color={theme.colors.onSurface} />
          </TouchableOpacity>
          <Text style={[styles.quantityValue, { color: theme.colors.onSurface }]}>{quantity}</Text>
          <TouchableOpacity
            style={[styles.quantityButton, { borderColor: theme.colors.outline }]}
            onPress={() => setQuantity(prev => prev + 1)}
          >
            <Icon source="plus" size={20} color={theme.colors.onSurface} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Add to Cart Button */}
      <Button
        mode="contained"
        onPress={handleAddToCart}
        style={styles.addButton}
        icon="cart"
      >
        {existingCartItem ? 'Update Cart' : 'Add to Cart'} • {calculateItemPrice().toFixed(2)} EGP
      </Button>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  optionsContainer: {
    marginBottom: 16,
  },
  optionGroup: {
    marginBottom: 16,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  choicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  choiceButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  choiceText: {
    fontSize: 14,
  },
  quantityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  quantityLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityValue: {
    fontSize: 18,
    fontWeight: '600',
    minWidth: 30,
    textAlign: 'center',
  },
  addButton: {
    marginTop: 8,
  },
});


