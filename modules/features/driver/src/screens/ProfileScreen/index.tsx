import { Screen, ScrollContainer, Button, Rating, ImagePicker } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Icon, Card, TextInput } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { useNavigation } from '@react-navigation/native';
import type { DriverTabsScreenProps } from '../../navigation';
import { logout } from '@modules/features-auth';
import { removeTokensStorage } from '@modules/features-auth';
import { reset } from '@modules/navigation';
import { Toast } from 'toastify-react-native';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<DriverTabsScreenProps<'profile'>['navigation']>();
  const dispatch = useAppDispatch();
  const driver = useAppSelector(state => state.driver);
  const user = useAppSelector(state => state.user.user);
  const [vehicleType, setVehicleType] = React.useState('Motorcycle');
  const [licenseNumber, setLicenseNumber] = React.useState('12345678');

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await removeTokensStorage();
            dispatch(logout());
            reset('authStack');
          },
        },
      ],
    );
  };

  const handleUploadDocument = (type: 'license' | 'vehicle') => {
    Toast.show({
      type: 'info',
      text1: 'Document Upload',
      text2: `${type === 'license' ? 'License' : 'Vehicle'} document upload functionality`,
    });
    // TODO: Implement document upload
  };

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <TouchableOpacity
            style={[styles.avatarContainer, { backgroundColor: theme.colors.primaryContainer }]}
            onPress={() => {
              // Open image picker
            }}
          >
            <Icon source="account" size={48} color={theme.colors.primary} />
            <View style={[styles.editAvatarBadge, { backgroundColor: theme.colors.primary }]}>
              <Icon source="camera" size={16} color={theme.colors.onPrimary} />
            </View>
          </TouchableOpacity>
          <Text style={[styles.name, { color: theme.colors.onSurface }]}>
            {user?.name || 'Driver'}
          </Text>
          <Text style={[styles.phone, { color: theme.colors.onSurfaceVariant }]}>
            {user?.phone || ''}
          </Text>
          <View style={styles.ratingContainer}>
            <Rating rating={driver.rating} size={24} readonly showLabel />
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <Card style={[styles.statCard, { backgroundColor: theme.colors.surface }]}>
            <Icon source="package-variant" size={32} color={theme.colors.primary} />
            <Text style={[styles.statValue, { color: theme.colors.onSurface }]}>
              {driver.totalDeliveries}
            </Text>
            <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>
              Total Deliveries
            </Text>
          </Card>
          <Card style={[styles.statCard, { backgroundColor: theme.colors.surface }]}>
            <Icon source="cash-multiple" size={32} color={theme.colors.primary} />
            <Text style={[styles.statValue, { color: theme.colors.onSurface }]}>
              {driver.totalEarnings.toFixed(2)}
            </Text>
            <Text style={[styles.statLabel, { color: theme.colors.onSurfaceVariant }]}>
              Total Earnings (EGP)
            </Text>
          </Card>
        </View>

        {/* Vehicle Info */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
            Vehicle Information
          </Text>
          <TextInput
            mode="outlined"
            label="Vehicle Type"
            value={vehicleType}
            onChangeText={setVehicleType}
            style={styles.input}
            editable={false}
          />
          <TextInput
            mode="outlined"
            label="License Number"
            value={licenseNumber}
            onChangeText={setLicenseNumber}
            style={styles.input}
            editable={false}
          />
        </Card>

        {/* Documents */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>Documents</Text>
          <TouchableOpacity
            style={styles.documentItem}
            onPress={() => handleUploadDocument('license')}
          >
            <Icon source="file-document" size={24} color={theme.colors.primary} />
            <View style={styles.documentInfo}>
              <Text style={[styles.documentLabel, { color: theme.colors.onSurface }]}>
                Driver License
              </Text>
              <Text style={[styles.documentStatus, { color: theme.colors.onSurfaceVariant }]}>
                Uploaded
              </Text>
            </View>
            <Icon source="chevron-right" size={20} color={theme.colors.onSurfaceVariant} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.documentItem}
            onPress={() => handleUploadDocument('vehicle')}
          >
            <Icon source="car" size={24} color={theme.colors.primary} />
            <View style={styles.documentInfo}>
              <Text style={[styles.documentLabel, { color: theme.colors.onSurface }]}>
                Vehicle Registration
              </Text>
              <Text style={[styles.documentStatus, { color: theme.colors.onSurfaceVariant }]}>
                Uploaded
              </Text>
            </View>
            <Icon source="chevron-right" size={20} color={theme.colors.onSurfaceVariant} />
          </TouchableOpacity>
        </Card>

        {/* Logout */}
        <Button
          mode="outlined"
          onPress={handleLogout}
          style={[styles.logoutButton, { borderColor: theme.colors.error }]}
          textColor={theme.colors.error}
          icon="logout"
        >
          Logout
        </Button>
      </ScrollContainer>
    </Screen>
  );
});

