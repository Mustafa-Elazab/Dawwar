import {
  Screen,
  BusinessCard,
  LoadingSpinner,
  EmptyState,
  BottomSheet,
  Button,
  SearchBar,
} from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Text, RefreshControl } from 'react-native';
import { Icon } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { CustomerStackScreenProps } from '../../navigation';
import styles from './styles';
import { useGetBusinessesApi, useGetCategoriesApi } from '../../api';

type SortOption = 'distance' | 'rating' | 'deliveryTime';

export default React.memo(() => {
  const theme = useAppTheme();
  const route = useRoute<CustomerStackScreenProps<'businessList'>['route']>();
  const navigation = useNavigation<CustomerStackScreenProps<'businessList'>['navigation']>();
  
  const initialSearch = route.params?.search || '';
  const initialCategory = route.params?.category;
  
  const [searchQuery, setSearchQuery] = React.useState(initialSearch || '');
  const [selectedCategory, setSelectedCategory] = React.useState(initialCategory);
  const [sortBy, setSortBy] = React.useState<SortOption>('distance');
  const [viewMode, setViewMode] = React.useState<'list' | 'grid'>('list');
  const [showFilters, setShowFilters] = React.useState(false);

  const { data: businessesData, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useGetBusinessesApi({
      category: selectedCategory,
      search: searchQuery,
      limit: 20,
    });

  const { data: categories = [] } = useGetCategoriesApi();

  const businesses = React.useMemo(() => {
    const all = businessesData?.pages.flat() || [];
    // Simple sorting - in production, do this on the backend
    return [...all].sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'deliveryTime':
          return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
        case 'distance':
        default:
          return parseFloat(a.distance) - parseFloat(b.distance);
      }
    });
  }, [businessesData, sortBy]);

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const handleBusinessPress = (businessId: string) => {
    navigation.navigate('businessDetail', { businessId });
  };

  const renderItem = ({ item }: { item: any }) => (
    <BusinessCard
      name={item.name}
      image={item.image}
      category={item.category}
      rating={item.rating}
      distance={item.distance}
      deliveryTime={item.deliveryTime}
      onPress={() => handleBusinessPress(item.id)}
    />
  );

  if (isLoading && businesses.length === 0) {
    return (
      <Screen>
        <LoadingSpinner fullScreen message="Loading businesses..." />
      </Screen>
    );
  }

  return (
    <Screen>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon source="arrow-left" size={24} color={theme.colors.onSurface} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => setShowFilters(true)} style={styles.filterButton}>
            <Icon source="filter" size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
            style={styles.viewButton}
          >
            <Icon
              source={viewMode === 'list' ? 'view-grid' : 'view-list'}
              size={24}
              color={theme.colors.onSurface}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search restaurants..."
      />

      {/* Sort Options */}
      <View style={styles.sortContainer}>
        <Text style={[styles.sortLabel, { color: theme.colors.onSurfaceVariant }]}>Sort by:</Text>
        {(['distance', 'rating', 'deliveryTime'] as SortOption[]).map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => setSortBy(option)}
            style={[
              styles.sortButton,
              sortBy === option && { backgroundColor: theme.colors.primaryContainer },
            ]}
          >
            <Text
              style={[
                styles.sortButtonText,
                { color: sortBy === option ? theme.colors.primary : theme.colors.onSurface },
              ]}
            >
              {option.charAt(0).toUpperCase() + option.slice(1).replace(/([A-Z])/g, ' $1')}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Business List */}
      {businesses.length === 0 ? (
        <EmptyState
          title="No businesses found"
          message="Try adjusting your search or filters"
          actionLabel="Clear Filters"
          onAction={() => {
            setSearchQuery('');
            setSelectedCategory(undefined);
          }}
        />
      ) : (
        <FlatList
          data={businesses}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          numColumns={viewMode === 'grid' ? 2 : 1}
          contentContainerStyle={styles.listContent}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[theme.colors.primary]}
              tintColor={theme.colors.primary}
            />
          }
          ListFooterComponent={
            isFetchingNextPage ? <LoadingSpinner size="small" /> : null
          }
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Filters Bottom Sheet */}
      <BottomSheet visible={showFilters} onDismiss={() => setShowFilters(false)} title="Filters">
        <View style={styles.filtersContent}>
          <Text style={[styles.filterSectionTitle, { color: theme.colors.onSurface }]}>
            Category
          </Text>
          <View style={styles.categoriesList}>
            <TouchableOpacity
              onPress={() => setSelectedCategory(undefined)}
              style={[
                styles.categoryChip,
                !selectedCategory && { backgroundColor: theme.colors.primaryContainer },
              ]}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  { color: !selectedCategory ? theme.colors.primary : theme.colors.onSurface },
                ]}
              >
                All
              </Text>
            </TouchableOpacity>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                onPress={() => setSelectedCategory(category.name)}
                style={[
                  styles.categoryChip,
                  selectedCategory === category.name && {
                    backgroundColor: theme.colors.primaryContainer,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    {
                      color:
                        selectedCategory === category.name
                          ? theme.colors.primary
                          : theme.colors.onSurface,
                    },
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Button
            title="Apply Filters"
            onPress={() => setShowFilters(false)}
            variant="primary"
            fullWidth
            style={styles.applyButton}
          />
        </View>
      </BottomSheet>
    </Screen>
  );
});

