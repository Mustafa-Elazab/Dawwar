import { Screen, ScrollContainer, EmptyState } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity } from 'react-native';
import { Icon, Card, Badge, Chip } from 'react-native-paper';
import { useAppSelector } from '@modules/store';
import { useNavigation } from '@react-navigation/native';
import type { BusinessTabsScreenProps, BusinessStackScreenProps } from '../../navigation';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<BusinessTabsScreenProps<'orders'>['navigation']>();
  const stackNavigation = navigation.getParent<BusinessStackScreenProps<'orderDetail'>['navigation']>();
  const dispatch = useAppDispatch();
  const business = useAppSelector(state => state.business);
  const pendingOrders = business.pendingOrders;
  const activeOrders = business.activeOrders;
  const [selectedFilter, setSelectedFilter] = React.useState<'all' | 'pending' | 'active'>('all');

  const filteredOrders = React.useMemo(() => {
    if (selectedFilter === 'pending') {
      return pendingOrders;
    } else if (selectedFilter === 'active') {
      return activeOrders;
    }
    return [...pendingOrders, ...activeOrders];
  }, [selectedFilter, pendingOrders, activeOrders]);

  const renderOrder = ({ item }: { item: typeof pendingOrders[0] }) => (
    <Card
      style={[styles.orderCard, { backgroundColor: theme.colors.surface }]}
      onPress={() => stackNavigation?.navigate('orderDetail', { orderId: item.orderId })}
    >
      <View style={styles.orderHeader}>
        <View style={styles.orderInfo}>
          <Icon source="clipboard-text" size={24} color={theme.colors.primary} />
          <View style={styles.orderText}>
            <Text style={[styles.orderId, { color: theme.colors.onSurface }]}>
              Order #{item.orderId}
            </Text>
            <Text style={[styles.orderCustomer, { color: theme.colors.onSurfaceVariant }]}>
              {item.customerName}
            </Text>
            <Text style={[styles.orderTime, { color: theme.colors.onSurfaceVariant }]}>
              {new Date(item.createdAt).toLocaleString()}
            </Text>
          </View>
        </View>
        {item.status === 'pending' && (
          <Badge style={[styles.newBadge, { backgroundColor: theme.colors.error }]}>
            New
          </Badge>
        )}
      </View>
      <View style={styles.orderDetails}>
        <View style={styles.orderDetailRow}>
          <Icon source="cash" size={16} color={theme.colors.primary} />
          <Text style={[styles.orderTotal, { color: theme.colors.primary }]}>
            {item.total.toFixed(2)} EGP
          </Text>
        </View>
        <View style={styles.orderDetailRow}>
          <Icon source="package-variant" size={16} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.orderType, { color: theme.colors.onSurfaceVariant }]}>
            {item.orderType === 'items' ? 'Items' : item.orderType === 'text' ? 'Text Order' : 'Voice Order'}
          </Text>
        </View>
      </View>
    </Card>
  );

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        {/* Filter Chips */}
        <View style={styles.filterContainer}>
          <Chip
            selected={selectedFilter === 'all'}
            onPress={() => setSelectedFilter('all')}
            style={styles.filterChip}
            selectedColor={theme.colors.primary}
          >
            All
          </Chip>
          <Chip
            selected={selectedFilter === 'pending'}
            onPress={() => setSelectedFilter('pending')}
            style={styles.filterChip}
            selectedColor={theme.colors.primary}
          >
            Pending ({pendingOrders.length})
          </Chip>
          <Chip
            selected={selectedFilter === 'active'}
            onPress={() => setSelectedFilter('active')}
            style={styles.filterChip}
            selectedColor={theme.colors.primary}
          >
            Active
          </Chip>
        </View>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <EmptyState
            title="No orders"
            message={selectedFilter === 'pending' ? "No pending orders" : "No orders found"}
          />
        ) : (
          <FlatList
            data={filteredOrders}
            renderItem={renderOrder}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.ordersList}
            scrollEnabled={false}
          />
        )}
      </ScrollContainer>
    </Screen>
  );
});

