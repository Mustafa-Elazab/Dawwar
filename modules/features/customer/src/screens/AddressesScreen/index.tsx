import { Screen, ScrollContainer, Button, EmptyState } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Icon, Card, RadioButton } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { CustomerStackScreenProps } from '../../navigation';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { removeAddress, setDefaultAddress } from '../../store';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<CustomerStackScreenProps<'addresses'>['navigation']>();
  const dispatch = useAppDispatch();
  const addresses = useAppSelector(state => state.addresses.items);

  const handleDelete = (addressId: string, addressLabel: string) => {
    Alert.alert(
      'Delete Address',
      `Are you sure you want to delete "${addressLabel}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(removeAddress(addressId));
          },
        },
      ],
    );
  };

  const handleSetDefault = (addressId: string) => {
    dispatch(setDefaultAddress(addressId));
  };

  const renderAddress = ({ item }: { item: typeof addresses[0] }) => (
    <Card style={[styles.addressCard, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.addressHeader}>
        <RadioButton
          value={item.id}
          status={item.isDefault ? 'checked' : 'unchecked'}
          onPress={() => handleSetDefault(item.id)}
        />
        <View style={styles.addressContent}>
          <View style={styles.addressLabelRow}>
            <Text style={[styles.addressLabel, { color: theme.colors.onSurface }]}>
              {item.label}
            </Text>
            {item.isDefault && (
              <View style={[styles.defaultBadge, { backgroundColor: theme.colors.primaryContainer }]}>
                <Text style={[styles.defaultText, { color: theme.colors.onPrimaryContainer }]}>
                  Default
                </Text>
              </View>
            )}
          </View>
          <Text style={[styles.addressText, { color: theme.colors.onSurfaceVariant }]}>
            {item.address}
          </Text>
          {item.buildingNumber && (
            <Text style={[styles.addressDetail, { color: theme.colors.onSurfaceVariant }]}>
              Building: {item.buildingNumber}
              {item.floor && `, Floor: ${item.floor}`}
              {item.apartment && `, Apt: ${item.apartment}`}
            </Text>
          )}
          {item.notes && (
            <Text style={[styles.addressNotes, { color: theme.colors.onSurfaceVariant }]}>
              {item.notes}
            </Text>
          )}
        </View>
        <View style={styles.addressActions}>
          <TouchableOpacity
            onPress={() => navigation.navigate('editAddress', { addressId: item.id })}
            style={styles.actionButton}
          >
            <Icon source="pencil" size={20} color={theme.colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => handleDelete(item.id, item.label)}
            style={styles.actionButton}
          >
            <Icon source="delete" size={20} color={theme.colors.error} />
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );

  if (addresses.length === 0) {
    return (
      <Screen>
        <ScrollContainer>
          <View style={styles.emptyContainer}>
            <EmptyState
              title="No addresses saved"
              message="Add your delivery addresses to make ordering easier"
              actionLabel="Add Address"
              onAction={() => navigation.navigate('addAddress')}
            />
          </View>
        </ScrollContainer>
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={addresses}
        keyExtractor={item => item.id}
        renderItem={renderAddress}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          <Button
            mode="outlined"
            onPress={() => navigation.navigate('addAddress')}
            style={styles.addButton}
            icon="plus"
          >
            Add New Address
          </Button>
        }
      />
    </Screen>
  );
});


