import { Screen, ScrollContainer, Button, StatsCard, EmptyState } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity } from 'react-native';
import { Icon, Card, Badge } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { useNavigation } from '@react-navigation/native';
import type { BusinessTabsScreenProps, BusinessStackScreenProps } from '../../navigation';
import { updateOrder } from '../../store';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<BusinessTabsScreenProps<'dashboard'>['navigation']>();
  const stackNavigation = navigation.getParent<BusinessStackScreenProps<'orderDetail'>['navigation']>();
  const dispatch = useAppDispatch();
  const business = useAppSelector(state => state.business);
  const pendingOrders = business.pendingOrders.slice(0, 5); // Show last 5
  const activeOrders = business.activeOrders.slice(0, 5); // Show last 5

  const renderOrderCard = (order: typeof business.orders[0], isPending: boolean) => (
    <Card
      style={[styles.orderCard, { backgroundColor: theme.colors.surface }]}
      onPress={() => stackNavigation?.navigate('orderDetail', { orderId: order.orderId })}
    >
      <View style={styles.orderHeader}>
        <View style={styles.orderInfo}>
          <Icon source="clipboard-text" size={20} color={theme.colors.primary} />
          <View style={styles.orderText}>
            <Text style={[styles.orderId, { color: theme.colors.onSurface }]}>
              Order #{order.orderId}
            </Text>
            <Text style={[styles.orderCustomer, { color: theme.colors.onSurfaceVariant }]}>
              {order.customerName}
            </Text>
          </View>
        </View>
        {isPending && (
          <Badge style={[styles.newBadge, { backgroundColor: theme.colors.error }]}>
            New
          </Badge>
        )}
      </View>
      <View style={styles.orderDetails}>
        <View style={styles.orderDetailRow}>
          <Icon source="clock-outline" size={16} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.orderDetailText, { color: theme.colors.onSurfaceVariant }]}>
            {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
        <View style={styles.orderDetailRow}>
          <Icon source="cash" size={16} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.orderTotal, { color: theme.colors.primary }]}>
            {order.total.toFixed(2)} EGP
          </Text>
        </View>
      </View>
    </Card>
  );

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <StatsCard
            title="Today's Orders"
            value={business.todayStats.orders.toString()}
            icon="clipboard-list"
            style={styles.statCard}
          />
          <StatsCard
            title="Revenue"
            value={`${business.todayStats.revenue.toFixed(2)} EGP`}
            icon="cash-multiple"
            style={styles.statCard}
          />
          <StatsCard
            title="Avg Order"
            value={`${business.todayStats.averageOrderValue.toFixed(2)} EGP`}
            icon="chart-line"
            style={styles.statCard}
          />
        </View>

        {/* Pending Orders */}
        {pendingOrders.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
                New Orders
              </Text>
              <Badge style={[styles.badge, { backgroundColor: theme.colors.error }]}>
                {business.pendingOrders.length}
              </Badge>
            </View>
            <FlatList
              data={pendingOrders}
              renderItem={({ item }) => renderOrderCard(item, true)}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.ordersList}
            />
            {business.pendingOrders.length > 5 && (
              <Button
                mode="outlined"
                onPress={() => navigation.navigate('orders')}
                style={styles.viewAllButton}
              >
                View All ({business.pendingOrders.length})
              </Button>
            )}
          </View>
        )}

        {/* Active Orders */}
        {activeOrders.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
                Active Orders
              </Text>
              <TouchableOpacity onPress={() => stackNavigation?.navigate('activeOrders')}>
                <Text style={[styles.viewAllText, { color: theme.colors.primary }]}>
                  View All
                </Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={activeOrders}
              renderItem={({ item }) => renderOrderCard(item, false)}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.ordersList}
            />
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Button
            mode="contained"
            onPress={() => navigation.navigate('menu')}
            style={styles.quickActionButton}
            icon="food"
          >
            Manage Menu
          </Button>
          <Button
            mode="outlined"
            onPress={() => stackNavigation?.navigate('reviews')}
            style={styles.quickActionButton}
            icon="star"
          >
            Reviews
          </Button>
        </View>

        {/* Empty State */}
        {pendingOrders.length === 0 && activeOrders.length === 0 && (
          <EmptyState
            title="No orders yet"
            message="New orders will appear here"
          />
        )}
      </ScrollContainer>
    </Screen>
  );
});


