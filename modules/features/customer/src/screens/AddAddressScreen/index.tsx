import { Screen, ScrollContainer, Button, MapPicker } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Alert } from 'react-native';
import { Icon, TextInput, Switch } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { CustomerStackScreenProps } from '../../navigation';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { addAddress } from '../../store';
import { Toast } from 'toastify-react-native';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<CustomerStackScreenProps<'addAddress'>['navigation']>();
  const dispatch = useAppDispatch();
  const addresses = useAppSelector(state => state.addresses.items);

  const [label, setLabel] = React.useState('');
  const [address, setAddress] = React.useState('');
  const [latitude, setLatitude] = React.useState(30.0444);
  const [longitude, setLongitude] = React.useState(31.2357);
  const [buildingNumber, setBuildingNumber] = React.useState('');
  const [floor, setFloor] = React.useState('');
  const [apartment, setApartment] = React.useState('');
  const [notes, setNotes] = React.useState('');
  const [isDefault, setIsDefault] = React.useState(false);
  const [showMapPicker, setShowMapPicker] = React.useState(false);

  const handleSave = () => {
    if (!label.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Label Required',
        text2: 'Please enter a label for this address',
      });
      return;
    }

    if (!address.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Address Required',
        text2: 'Please enter or select an address',
      });
      return;
    }

    dispatch(
      addAddress({
        id: `address-${Date.now()}`,
        label: label.trim(),
        address: address.trim(),
        latitude,
        longitude,
        buildingNumber: buildingNumber.trim() || undefined,
        floor: floor.trim() || undefined,
        apartment: apartment.trim() || undefined,
        notes: notes.trim() || undefined,
        isDefault: isDefault || addresses.length === 0,
      }),
    );

    Toast.show({
      type: 'success',
      text1: 'Address Added',
      text2: 'Address has been added successfully',
    });

    navigation.goBack();
  };

  const handleMapSelect = (location: { latitude: number; longitude: number; address: string }) => {
    setLatitude(location.latitude);
    setLongitude(location.longitude);
    setAddress(location.address);
    setShowMapPicker(false);
  };

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon source="arrow-left" size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>Add Address</Text>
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
            {address || 'Select Location on Map'}
          </Button>
          {address && (
            <Text style={[styles.addressPreview, { color: theme.colors.onSurfaceVariant }]}>
              {address}
            </Text>
          )}
        </View>

        <TextInput
          mode="outlined"
          label="Address *"
          placeholder="Enter full address"
          value={address}
          onChangeText={setAddress}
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
          disabled={!label.trim() || !address.trim()}
        >
          Save Address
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


