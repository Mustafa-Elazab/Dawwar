import { Screen, ScrollContainer, Button, StatusBadge } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Linking, Alert } from 'react-native';
import { Icon, Card, TextInput, Divider } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { DriverStackScreenProps } from '../../navigation';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { updateActiveDeliveryStatus } from '../../store';
import { Toast } from 'toastify-react-native';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const route = useRoute<DriverStackScreenProps<'activeDelivery'>['route']>();
  const navigation = useNavigation<DriverStackScreenProps<'activeDelivery'>['navigation']>();
  const { orderId } = route.params;
  const dispatch = useAppDispatch();
  const activeDelivery = useAppSelector(state => state.driver.activeDelivery);
  const [otp, setOtp] = React.useState('');
  const [showOtpInput, setShowOtpInput] = React.useState(false);
  const [otpType, setOtpType] = React.useState<'pickup' | 'delivery'>('pickup');

  if (!activeDelivery || activeDelivery.orderId !== orderId) {
    return (
      <Screen>
        <ScrollContainer style={styles.container}>
          <Text style={[styles.errorText, { color: theme.colors.error }]}>
            Active delivery not found
          </Text>
        </ScrollContainer>
      </Screen>
    );
  }

  const handleCallBusiness = () => {
    if (activeDelivery.businessPhone) {
      Linking.openURL(`tel:${activeDelivery.businessPhone}`).catch(() => {
        Alert.alert('Error', 'Unable to make phone call');
      });
    }
  };

  const handleCallCustomer = () => {
    Linking.openURL(`tel:${activeDelivery.customerPhone}`).catch(() => {
      Alert.alert('Error', 'Unable to make phone call');
    });
  };

  const handleNavigate = (location: { latitude: number; longitude: number }, label: string) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Unable to open maps');
    });
  };

  const handlePickupConfirmation = () => {
    if (!activeDelivery.pickupOtp) {
      // No OTP required, just confirm
      dispatch(
        updateActiveDeliveryStatus({
          status: 'picked_up',
          timestamp: new Date().toISOString(),
        }),
      );
      Toast.show({
        type: 'success',
        text1: 'Pickup Confirmed',
        text2: 'Order has been picked up successfully',
      });
    } else {
      // Show OTP input
      setOtpType('pickup');
      setShowOtpInput(true);
    }
  };

  const handleDeliveryConfirmation = () => {
    if (!activeDelivery.deliveryOtp) {
      // No OTP required, just confirm
      dispatch(
        updateActiveDeliveryStatus({
          status: 'delivered',
          timestamp: new Date().toISOString(),
        }),
      );
      Toast.show({
        type: 'success',
        text1: 'Delivery Confirmed',
        text2: 'Order has been delivered successfully',
      });
      navigation.goBack();
    } else {
      // Show OTP input
      setOtpType('delivery');
      setShowOtpInput(true);
    }
  };

  const handleOtpSubmit = () => {
    const correctOtp = otpType === 'pickup' ? activeDelivery.pickupOtp : activeDelivery.deliveryOtp;
    
    if (otp === correctOtp) {
      if (otpType === 'pickup') {
        dispatch(
          updateActiveDeliveryStatus({
            status: 'picked_up',
            timestamp: new Date().toISOString(),
          }),
        );
        Toast.show({
          type: 'success',
          text1: 'Pickup Confirmed',
          text2: 'Order has been picked up successfully',
        });
      } else {
        dispatch(
          updateActiveDeliveryStatus({
            status: 'delivered',
            timestamp: new Date().toISOString(),
          }),
        );
        Toast.show({
          type: 'success',
          text1: 'Delivery Confirmed',
          text2: 'Order has been delivered successfully',
        });
        navigation.goBack();
      }
      setShowOtpInput(false);
      setOtp('');
    } else {
      Toast.show({
        type: 'error',
        text1: 'Invalid OTP',
        text2: 'Please enter the correct OTP code',
      });
    }
  };

  const getNextAction = () => {
    switch (activeDelivery.status) {
      case 'accepted':
        return {
          label: 'Confirm Pickup',
          action: handlePickupConfirmation,
          icon: 'package-variant',
        };
      case 'picked_up':
        return {
          label: 'Start Navigation to Customer',
          action: () => {
            dispatch(
              updateActiveDeliveryStatus({
                status: 'on_the_way',
                timestamp: new Date().toISOString(),
              }),
            );
            handleNavigate(activeDelivery.customerLocation, 'Customer Location');
          },
          icon: 'navigation',
        };
      case 'on_the_way':
        return {
          label: 'Confirm Delivery',
          action: handleDeliveryConfirmation,
          icon: 'check-circle',
        };
      default:
        return null;
    }
  };

  const nextAction = getNextAction();

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon source="arrow-left" size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>
            Order #{activeDelivery.orderId}
          </Text>
          <View style={{ width: 24 }} />
        </View>

        <StatusBadge status={activeDelivery.status} style={styles.statusBadge} />

        {/* Business Info */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.cardHeader}>
            <Icon source="store" size={24} color={theme.colors.primary} />
            <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
              Pickup Location
            </Text>
          </View>
          <Text style={[styles.businessName, { color: theme.colors.onSurface }]}>
            {activeDelivery.businessName}
          </Text>
          <Text style={[styles.address, { color: theme.colors.onSurfaceVariant }]}>
            {activeDelivery.businessAddress}
          </Text>
          <View style={styles.actionsRow}>
            <Button
              mode="outlined"
              onPress={() => handleNavigate(activeDelivery.businessLocation, 'Business Location')}
              style={styles.actionButton}
              icon="map-marker"
            >
              Navigate
            </Button>
            {activeDelivery.businessPhone && (
              <Button
                mode="outlined"
                onPress={handleCallBusiness}
                style={styles.actionButton}
                icon="phone"
              >
                Call
              </Button>
            )}
          </View>
        </Card>

        {/* Customer Info */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.cardHeader}>
            <Icon source="account" size={24} color={theme.colors.primary} />
            <Text style={[styles.cardTitle, { color: theme.colors.onSurface }]}>
              Delivery Location
            </Text>
          </View>
          <Text style={[styles.customerName, { color: theme.colors.onSurface }]}>
            {activeDelivery.customerName}
          </Text>
          <Text style={[styles.address, { color: theme.colors.onSurfaceVariant }]}>
            {activeDelivery.customerAddress}
          </Text>
          <View style={styles.actionsRow}>
            <Button
              mode="outlined"
              onPress={() => handleNavigate(activeDelivery.customerLocation, 'Customer Location')}
              style={styles.actionButton}
              icon="map-marker"
            >
              Navigate
            </Button>
            <Button
              mode="outlined"
              onPress={handleCallCustomer}
              style={styles.actionButton}
              icon="phone"
            >
              Call
            </Button>
          </View>
        </Card>

        {/* Delivery Info */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.infoRow}>
            <Icon source="cash" size={20} color={theme.colors.primary} />
            <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
              Delivery Fee
            </Text>
            <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
              {activeDelivery.deliveryFee.toFixed(2)} EGP
            </Text>
          </View>
          <Divider style={styles.divider} />
          <View style={styles.infoRow}>
            <Icon source="routes" size={20} color={theme.colors.primary} />
            <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
              Distance
            </Text>
            <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
              {activeDelivery.distance.toFixed(1)} km
            </Text>
          </View>
          <Divider style={styles.divider} />
          <View style={styles.infoRow}>
            <Icon source="package-variant" size={20} color={theme.colors.primary} />
            <Text style={[styles.infoLabel, { color: theme.colors.onSurfaceVariant }]}>
              Items
            </Text>
            <Text style={[styles.infoValue, { color: theme.colors.onSurface }]}>
              {activeDelivery.itemsCount} {activeDelivery.itemsCount === 1 ? 'item' : 'items'}
            </Text>
          </View>
          {activeDelivery.specialInstructions && (
            <>
              <Divider style={styles.divider} />
              <View style={styles.instructions}>
                <Icon source="note-text" size={20} color={theme.colors.primary} />
                <Text style={[styles.instructionsText, { color: theme.colors.onSurfaceVariant }]}>
                  {activeDelivery.specialInstructions}
                </Text>
              </View>
            </>
          )}
        </Card>

        {/* OTP Input Modal */}
        {showOtpInput && (
          <Card style={[styles.otpCard, { backgroundColor: theme.colors.surface }]}>
            <Text style={[styles.otpTitle, { color: theme.colors.onSurface }]}>
              {otpType === 'pickup' ? 'Pickup OTP' : 'Delivery OTP'}
            </Text>
            <Text style={[styles.otpSubtitle, { color: theme.colors.onSurfaceVariant }]}>
              Enter the OTP code to confirm {otpType === 'pickup' ? 'pickup' : 'delivery'}
            </Text>
            <TextInput
              mode="outlined"
              label="OTP Code"
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
              maxLength={4}
              style={styles.otpInput}
              autoFocus
            />
            <View style={styles.otpActions}>
              <Button
                mode="outlined"
                onPress={() => {
                  setShowOtpInput(false);
                  setOtp('');
                }}
                style={styles.otpButton}
              >
                Cancel
              </Button>
              <Button
                mode="contained"
                onPress={handleOtpSubmit}
                style={styles.otpButton}
                disabled={otp.length !== 4}
              >
                Confirm
              </Button>
            </View>
          </Card>
        )}

        {/* Next Action Button */}
        {nextAction && (
          <Button
            mode="contained"
            onPress={nextAction.action}
            style={styles.nextActionButton}
            icon={nextAction.icon}
          >
            {nextAction.label}
          </Button>
        )}
      </ScrollContainer>
    </Screen>
  );
});


