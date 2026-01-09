import { Screen, ScrollContainer, Button, EmptyState } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Icon, Card, FAB } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { useNavigation } from '@react-navigation/native';
import type { BusinessTabsScreenProps, BusinessStackScreenProps } from '../../navigation';
import { removeMenuItem } from '../../store';
import { Toast } from 'toastify-react-native';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<BusinessTabsScreenProps<'menu'>['navigation']>();
  const stackNavigation = navigation.getParent<BusinessStackScreenProps<'addMenuItem'>['navigation']>();
  const dispatch = useAppDispatch();
  const menu = useAppSelector(state => state.business.menu);

  const handleDeleteItem = (itemId: string, itemName: string) => {
    Alert.alert(
      'Delete Item',
      `Are you sure you want to delete "${itemName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(removeMenuItem(itemId));
            Toast.show({
              type: 'success',
              text1: 'Item Deleted',
              text2: 'Item has been removed from menu',
            });
          },
        },
      ],
    );
  };

  const renderCategory = ({ item: category }: { item: typeof menu[0] }) => (
    <View style={styles.categoryContainer} key={category.id}>
      <Text style={[styles.categoryTitle, { color: theme.colors.onSurface }]}>
        {category.name}
      </Text>
      {category.items.map(item => (
        <Card key={item.id} style={[styles.itemCard, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.itemContent}>
            {item.image && (
              <View style={styles.itemImageContainer}>
                <Icon source="image" size={48} color={theme.colors.onSurfaceVariant} />
              </View>
            )}
            <View style={styles.itemInfo}>
              <View style={styles.itemHeader}>
                <Text style={[styles.itemName, { color: theme.colors.onSurface }]}>
                  {item.name}
                </Text>
                {!item.available && (
                  <Text style={[styles.unavailableBadge, { color: theme.colors.error }]}>
                    Unavailable
                  </Text>
                )}
              </View>
              {item.description && (
                <Text style={[styles.itemDescription, { color: theme.colors.onSurfaceVariant }]}>
                  {item.description}
                </Text>
              )}
              <Text style={[styles.itemPrice, { color: theme.colors.primary }]}>
                {item.price.toFixed(2)} EGP
              </Text>
            </View>
            <View style={styles.itemActions}>
              <TouchableOpacity
                onPress={() => stackNavigation?.navigate('editMenuItem', { itemId: item.id })}
              >
                <Icon source="pencil" size={20} color={theme.colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDeleteItem(item.id, item.name)}>
                <Icon source="delete" size={20} color={theme.colors.error} />
              </TouchableOpacity>
            </View>
          </View>
        </Card>
      ))}
    </View>
  );

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        {menu.length === 0 ? (
          <EmptyState
            title="No menu items"
            message="Add items to your menu to get started"
            actionLabel="Add Item"
            onAction={() => stackNavigation?.navigate('addMenuItem')}
          />
        ) : (
          <FlatList
            data={menu}
            renderItem={renderCategory}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.menuList}
            scrollEnabled={false}
          />
        )}
      </ScrollContainer>
      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={() => stackNavigation?.navigate('addMenuItem')}
        label="Add Item"
      />
    </Screen>
  );
});


