import { Screen, ScrollContainer, StatusBadge, EmptyState } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity } from 'react-native';
import { Icon, Card, Chip } from 'react-native-paper';
import { useAppSelector } from '@modules/store';
import { useNavigation } from '@react-navigation/native';
import type { BusinessStackScreenProps } from '../../navigation';
import styles from './styles';

type OrderStatusFilter = 'all' | 'accepted' | 'preparing' | 'ready' | 'on_the_way';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<BusinessStackScreenProps<'activeOrders'>['navigation']>();
  const activeOrders = useAppSelector(state => state.business.activeOrders);
  const [selectedFilter, setSelectedFilter] = React.useState<OrderStatusFilter>('all');

  const filteredOrders = React.useMemo(() => {
    if (selectedFilter === 'all') {
      return activeOrders;
    }
    return activeOrders.filter(order => order.status === selectedFilter);
  }, [selectedFilter, activeOrders]);

  const renderOrder = ({ item }: { item: typeof activeOrders[0] }) => (
    <Card
      style={[styles.orderCard, { backgroundColor: theme.colors.surface }]}
      onPress={() => navigation.navigate('orderDetail', { orderId: item.orderId })}
    >
      <View style={styles.orderHeader}>
        <View style={styles.orderInfo}>
          <Icon source="package-variant" size={24} color={theme.colors.primary} />
          <View style={styles.orderText}>
            <Text style={[styles.orderId, { color: theme.colors.onSurface }]}>
              Order #{item.orderId}
            </Text>
            <Text style={[styles.orderCustomer, { color: theme.colors.onSurfaceVariant }]}>
              {item.customerName}
            </Text>
          </View>
        </View>
        <StatusBadge status={item.status} />
      </View>
      <View style={styles.orderDetails}>
        <View style={styles.orderDetailRow}>
          <Icon source="cash" size={16} color={theme.colors.primary} />
          <Text style={[styles.orderTotal, { color: theme.colors.primary }]}>
            {item.total.toFixed(2)} EGP
          </Text>
        </View>
        {item.driverName && (
          <View style={styles.orderDetailRow}>
            <Icon source="account-circle" size={16} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.driverName, { color: theme.colors.onSurfaceVariant }]}>
              {item.driverName}
            </Text>
          </View>
        )}
      </View>
    </Card>
  );

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon source="arrow-left" size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>
            Active Orders
          </Text>
          <View style={{ width: 24 }} />
        </View>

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
            selected={selectedFilter === 'accepted'}
            onPress={() => setSelectedFilter('accepted')}
            style={styles.filterChip}
            selectedColor={theme.colors.primary}
          >
            Accepted
          </Chip>
          <Chip
            selected={selectedFilter === 'preparing'}
            onPress={() => setSelectedFilter('preparing')}
            style={styles.filterChip}
            selectedColor={theme.colors.primary}
          >
            Preparing
          </Chip>
          <Chip
            selected={selectedFilter === 'ready'}
            onPress={() => setSelectedFilter('ready')}
            style={styles.filterChip}
            selectedColor={theme.colors.primary}
          >
            Ready
          </Chip>
          <Chip
            selected={selectedFilter === 'on_the_way'}
            onPress={() => setSelectedFilter('on_the_way')}
            style={styles.filterChip}
            selectedColor={theme.colors.primary}
          >
            On the Way
          </Chip>
        </View>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <EmptyState
            title="No active orders"
            message="Active orders will appear here"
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


