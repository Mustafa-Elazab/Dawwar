import { Screen, ScrollContainer, BusinessCard, EmptyState } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { Icon } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { CustomerTabsScreenProps, CustomerStackScreenProps } from '../../navigation';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { removeFavorite } from '../../store';
import { Toast } from 'toastify-react-native';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<CustomerTabsScreenProps<'favorites'>['navigation']>();
  const stackNavigation = navigation.getParent<CustomerStackScreenProps<'businessDetail'>['navigation']>();
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(state => state.favorites.items);
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // TODO: Refetch favorites from API
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const handleRemoveFavorite = (businessId: string) => {
    dispatch(removeFavorite(businessId));
    Toast.show({
      type: 'success',
      text1: 'Removed from Favorites',
      text2: 'Business has been removed from your favorites',
    });
  };

  if (favorites.length === 0) {
    return (
      <Screen>
        <ScrollContainer>
          <View style={styles.emptyContainer}>
            <EmptyState
              title="No favorites yet"
              message="Save your favorite businesses to see them here"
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
      <FlatList
        data={favorites}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardContainer}>
            <BusinessCard
              businessId={item.businessId}
              name={item.businessName}
              image={item.businessImage || ''}
              category={item.businessCategory || ''}
              rating={4.5}
              distance="2 km"
              deliveryTime="30 min"
              onPress={() => {
                stackNavigation?.navigate('businessDetail', { businessId: item.businessId });
              }}
            />
            <TouchableOpacity
              style={[styles.favoriteButton, { backgroundColor: theme.colors.errorContainer }]}
              onPress={() => handleRemoveFavorite(item.businessId)}
            >
              <Icon source="heart" size={20} color={theme.colors.onErrorContainer} />
            </TouchableOpacity>
          </View>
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
      />
    </Screen>
  );
});
