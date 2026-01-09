import { Screen, ScrollContainer, Button, MapPicker } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Icon, TextInput, Switch } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { CustomerStackScreenProps } from '../../navigation';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { updateAddress } from '../../store';
import { Toast } from 'toastify-react-native';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const route = useRoute<CustomerStackScreenProps<'editAddress'>['route']>();
  const navigation = useNavigation<CustomerStackScreenProps<'editAddress'>['navigation']>();
  const dispatch = useAppDispatch();
  const { addressId } = route.params;
  const addresses = useAppSelector(state => state.addresses.items);
  const address = addresses.find(addr => addr.id === addressId);

  const [label, setLabel] = React.useState(address?.label || '');
  const [addressText, setAddressText] = React.useState(address?.address || '');
  const [latitude, setLatitude] = React.useState(address?.latitude || 30.0444);
  const [longitude, setLongitude] = React.useState(address?.longitude || 31.2357);
  const [buildingNumber, setBuildingNumber] = React.useState(address?.buildingNumber || '');
  const [floor, setFloor] = React.useState(address?.floor || '');
  const [apartment, setApartment] = React.useState(address?.apartment || '');
  const [notes, setNotes] = React.useState(address?.notes || '');
  const [isDefault, setIsDefault] = React.useState(address?.isDefault || false);
  const [showMapPicker, setShowMapPicker] = React.useState(false);

  React.useEffect(() => {
    if (address) {
      setLabel(address.label);
      setAddressText(address.address);
      setLatitude(address.latitude);
      setLongitude(address.longitude);
      setBuildingNumber(address.buildingNumber || '');
      setFloor(address.floor || '');
      setApartment(address.apartment || '');
      setNotes(address.notes || '');
      setIsDefault(address.isDefault || false);
    }
  }, [address]);

  if (!address) {
    return (
      <Screen>
        <ScrollContainer style={styles.container}>
          <Text style={[styles.errorText, { color: theme.colors.error }]}>
            Address not found
          </Text>
        </ScrollContainer>
      </Screen>
    );
  }

  const handleSave = () => {
    if (!label.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Label Required',
        text2: 'Please enter a label for this address',
      });
      return;
    }

    if (!addressText.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Address Required',
        text2: 'Please enter or select an address',
      });
      return;
    }

    dispatch(
      updateAddress({
        ...address,
        label: label.trim(),
        address: addressText.trim(),
        latitude,
        longitude,
        buildingNumber: buildingNumber.trim() || undefined,
        floor: floor.trim() || undefined,
        apartment: apartment.trim() || undefined,
        notes: notes.trim() || undefined,
        isDefault,
      }),
    );

    Toast.show({
      type: 'success',
      text1: 'Address Updated',
      text2: 'Address has been updated successfully',
    });

    navigation.goBack();
  };

  const handleMapSelect = (location: { latitude: number; longitude: number; address: string }) => {
    setLatitude(location.latitude);
    setLongitude(location.longitude);
    setAddressText(location.address);
    setShowMapPicker(false);
  };

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon source="arrow-left" size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>Edit Address</Text>
          <View style={{ width: 24 }} />
        </View>

        <TextInput
          mode="outlined"
          label="Label *"
          placeholder="e.g., Home, Work"
          value={label}
          onChangeText={setLabel}
          style={styles.input}
        />

        <View style={styles.mapSection}>
          <Text style={[styles.sectionLabel, { color: theme.colors.onSurface }]}>
            Location *
          </Text>
          <Button
            mode="outlined"
            onPress={() => setShowMapPicker(true)}
            style={styles.mapButton}
            icon="map-marker"
          >
            {addressText || 'Select Location on Map'}
          </Button>
          {addressText && (
            <Text style={[styles.addressPreview, { color: theme.colors.onSurfaceVariant }]}>
              {addressText}
            </Text>
          )}
        </View>

        <TextInput
          mode="outlined"
          label="Address *"
          placeholder="Enter full address"
          value={addressText}
          onChangeText={setAddressText}
          style={styles.input}
          multiline
          numberOfLines={2}
        />

        <View style={styles.row}>
          <TextInput
            mode="outlined"
            label="Building Number"
            placeholder="123"
            value={buildingNumber}
            onChangeText={setBuildingNumber}
            style={[styles.input, styles.halfInput]}
            keyboardType="number-pad"
          />
          <TextInput
            mode="outlined"
            label="Floor"
            placeholder="3"
            value={floor}
            onChangeText={setFloor}
            style={[styles.input, styles.halfInput]}
            keyboardType="number-pad"
          />
        </View>

        <TextInput
          mode="outlined"
          label="Apartment"
          placeholder="12A"
          value={apartment}
          onChangeText={setApartment}
          style={styles.input}
        />

        <TextInput
          mode="outlined"
          label="Notes (Optional)"
          placeholder="Delivery instructions..."
          value={notes}
          onChangeText={setNotes}
          style={styles.input}
          multiline
          numberOfLines={3}
        />

        <View style={styles.defaultSection}>
          <View style={styles.defaultContent}>
            <Icon source="star" size={20} color={theme.colors.primary} />
            <Text style={[styles.defaultLabel, { color: theme.colors.onSurface }]}>
              Set as default address
            </Text>
          </View>
          <Switch value={isDefault} onValueChange={setIsDefault} />
        </View>

        <Button
          mode="contained"
          onPress={handleSave}
          style={styles.saveButton}
          icon="check"
          disabled={!label.trim() || !addressText.trim()}
        >
          Update Address
        </Button>

        {showMapPicker && (
          <MapPicker
            visible={showMapPicker}
            onDismiss={() => setShowMapPicker(false)}
            onConfirm={handleMapSelect}
            initialLocation={{ latitude, longitude }}
          />
        )}
      </ScrollContainer>
    </Screen>
  );
});

