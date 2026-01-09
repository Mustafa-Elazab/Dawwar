import {
  Screen,
  ScrollContainer,
  SearchBar,
  CategoryCard,
  BusinessCard,
  OrderCard,
  LoadingSpinner,
} from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { CustomerStackScreenProps, CustomerTabsScreenProps } from '../../navigation';
import styles from './styles';
import { useGetBusinessesApi, useGetCategoriesApi, useGetOrdersApi } from '../../api';
import { getCurrentLocation } from '@modules/utils';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<CustomerTabsScreenProps<'home'>['navigation']>();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [location, setLocation] = React.useState<string>('Cairo, Egypt');

  const { data: categories = [], isLoading: categoriesLoading } = useGetCategoriesApi();
  const { data: businessesData, isLoading: businessesLoading } = useGetBusinessesApi({ limit: 6 });
  const { data: recentOrders = [], isLoading: ordersLoading } = useGetOrdersApi({ limit: 3 });

  const featuredBusinesses = React.useMemo(() => {
    return businessesData?.pages.flat() || [];
  }, [businessesData]);

  // Get user location on mount
  React.useEffect(() => {
    getCurrentLocation()
      .then((loc) => {
        // In production, reverse geocode to get address
        setLocation('Cairo, Egypt');
      })
      .catch((error) => {
        console.error('Error getting location:', error);
      });
  }, []);

  const handleCategoryPress = (categoryId: string, categoryName: string) => {
    (navigation.getParent() as any)?.navigate('businessList', { category: categoryName });
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      (navigation.getParent() as any)?.navigate('businessList', { search: query });
    }
  };

  const handleBusinessPress = (businessId: string) => {
    (navigation.getParent() as any)?.navigate('businessDetail', { businessId });
  };

  const displayedCategories = categories.slice(0, 6);

  return (
    <Screen>
      <ScrollContainer
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
      >
        {/* Header with Location */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.locationContainer}>
            <Icon source="map-marker" size={20} color={theme.colors.primary} />
            <Text style={[styles.locationText, { color: theme.colors.onSurface }]}>
              {location}
            </Text>
            <Icon source="chevron-down" size={16} color={theme.colors.onSurfaceVariant} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <SearchBar
          value={searchQuery}
          onChangeText={handleSearch}
          placeholder="Search restaurants, food..."
        />

        {/* Categories Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
            Categories
          </Text>
          <View style={styles.categoriesContainer}>
            {categoriesLoading ? (
              <LoadingSpinner size="small" />
            ) : (
              displayedCategories.map((category) => (
                <CategoryCard
                  key={category.id}
                  name={category.name}
                  image={category.image}
                  icon={category.icon}
                  onPress={() => handleCategoryPress(category.id, category.name)}
                />
              ))
            )}
          </View>
        </View>

        {/* Featured Businesses Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
              Featured Restaurants
            </Text>
            <TouchableOpacity
              onPress={() => (navigation.getParent() as any)?.navigate('businessList')}
            >
              <Text style={[styles.seeAll, { color: theme.colors.primary }]}>See All</Text>
            </TouchableOpacity>
          </View>
          {businessesLoading ? (
            <LoadingSpinner size="small" />
          ) : (
            <View style={styles.businessesContainer}>
              {featuredBusinesses.map((business) => (
                <BusinessCard
                  key={business.id}
                  name={business.name}
                  image={business.image}
                  category={business.category}
                  rating={business.rating}
                  distance={business.distance}
                  deliveryTime={business.deliveryTime}
                  onPress={() => handleBusinessPress(business.id)}
                />
              ))}
            </View>
          )}
        </View>

        {/* Recent Orders Section */}
        {recentOrders.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
                Recent Orders
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('orders')}>
                <Text style={[styles.seeAll, { color: theme.colors.primary }]}>See All</Text>
              </TouchableOpacity>
            </View>
            {ordersLoading ? (
              <LoadingSpinner size="small" />
            ) : (
              <View style={styles.ordersContainer}>
                {recentOrders.map((order) => (
                  <OrderCard
                    key={order.id}
                    orderId={order.id}
                    businessName={order.businessName}
                    items={order.items}
                    total={order.total}
                    status={order.status}
                    orderDate={order.orderDate}
                    onPress={() => navigation.navigate('orders')}
                  />
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollContainer>
    </Screen>
  );
});

