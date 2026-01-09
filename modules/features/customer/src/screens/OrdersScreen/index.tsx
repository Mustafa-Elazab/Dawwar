import { Screen, ScrollContainer, OrderCard, EmptyState, SearchBar } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Text, RefreshControl } from 'react-native';
import { Icon, Chip } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { CustomerTabsScreenProps, CustomerStackScreenProps } from '../../navigation';
import { useAppSelector } from '@modules/store';
import styles from './styles';
import type { OrderStatus } from '../../store/order.types';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<CustomerTabsScreenProps<'orders'>['navigation']>();
  const stackNavigation = navigation.getParent<CustomerStackScreenProps<'orderDetail'>['navigation']>();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedStatus, setSelectedStatus] = React.useState<OrderStatus | 'all'>('all');

  const activeOrders = useAppSelector(state => state.order.activeOrders);
  const pastOrders = useAppSelector(state => state.order.pastOrders);
  const allOrders = [...activeOrders, ...pastOrders];
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // TODO: Refetch orders from API
    // For now, just simulate a refresh
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const statusFilters: Array<{ label: string; value: OrderStatus | 'all' }> = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'pending' },
    { label: 'Delivered', value: 'delivered' },
    { label: 'Cancelled', value: 'cancelled' },
  ];

  const filteredOrders = React.useMemo(() => {
    let filtered = allOrders;

    // Filter by status
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(order => order.status === selectedStatus);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        order =>
          order.businessName.toLowerCase().includes(query) ||
          order.id.toLowerCase().includes(query) ||
          order.items.some(item => item.name.toLowerCase().includes(query)),
      );
    }

    // Sort by date (newest first)
    return filtered.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [allOrders, selectedStatus, searchQuery]);

  if (allOrders.length === 0) {
    return (
      <Screen>
        <ScrollContainer>
          <View style={styles.container}>
            <EmptyState
              title="No orders yet"
              message="Your order history will appear here"
              actionLabel="Browse Restaurants"
              onAction={() => navigation.navigate('home')}
            />
          </View>
        </ScrollContainer>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.header}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search orders..."
          style={styles.searchBar}
        />
        <View style={styles.filtersContainer}>
          <FlatList
            horizontal
            data={statusFilters}
            keyExtractor={item => item.value}
            renderItem={({ item }) => (
              <Chip
                selected={selectedStatus === item.value}
                onPress={() => setSelectedStatus(item.value)}
                style={styles.filterChip}
                selectedColor={theme.colors.primary}
              >
                {item.label}
              </Chip>
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersContent}
          />
        </View>
      </View>
      <FlatList
        data={filteredOrders}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <OrderCard
            orderId={item.id}
            businessName={item.businessName}
            items={item.items.map(i => i.name)}
            total={item.total}
            status={item.status}
            orderDate={new Date(item.createdAt).toLocaleDateString()}
            onPress={() => {
              stackNavigation?.navigate('orderDetail', { orderId: item.id });
            }}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <EmptyState
              title="No orders found"
              message="Try adjusting your filters or search query"
            />
          </View>
        }
      />
    </Screen>
  );
});

