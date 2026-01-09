import {
  Screen,
  ScrollContainer,
  Rating,
  StatusBadge,
  Button,
  MapPicker,
  VoiceRecorder,
  ImagePicker,
} from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  Text,
  Linking,
  Alert,
} from 'react-native';
import { Icon, Card } from 'react-native-paper';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { CustomerStackScreenProps } from '../../navigation';
import styles from './styles';
import { useGetBusinessByIdApi } from '../../api';

export default React.memo(() => {
  const theme = useAppTheme();
  const route = useRoute<CustomerStackScreenProps<'businessDetail'>['route']>();
  const navigation = useNavigation<CustomerStackScreenProps<'businessDetail'>['navigation']>();
  const { businessId } = route.params;

  const { data: business, isLoading } = useGetBusinessByIdApi(businessId);
  const [hasMenu, setHasMenu] = React.useState(false); // Mock: detect if business has menu
  const [orderText, setOrderText] = React.useState('');

  // Mock: Check if business has menu (70% chance)
  React.useEffect(() => {
    if (business) {
      setHasMenu(Math.random() > 0.3);
    }
  }, [business]);

  const handleCall = () => {
    // Mock phone number
    const phoneNumber = '+201234567890';
    Linking.openURL(`tel:${phoneNumber}`).catch(() => {
      Alert.alert('Error', 'Unable to make phone call');
    });
  };

  const handleLocationPress = () => {
    // Navigate to map or open maps app
    Alert.alert('Location', 'Open in maps app');
  };

  if (isLoading || !business) {
    return (
      <Screen>
        <ScrollContainer>
          <View style={styles.loadingContainer}>
            <Text>Loading business details...</Text>
          </View>
        </ScrollContainer>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollContainer
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
      >
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          <Image source={{ uri: business.image }} style={styles.heroImage} />
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Icon source="arrow-left" size={24} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.favoriteButton}>
            <Icon source="heart-outline" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Business Info */}
        <View style={styles.infoSection}>
          <Text style={[styles.businessName, { color: theme.colors.onSurface }]}>
            {business.name}
          </Text>
          <View style={styles.metaRow}>
            <Rating rating={business.rating} size={20} readonly showLabel />
            <Text style={[styles.metaText, { color: theme.colors.onSurfaceVariant }]}>
              {business.distance} • {business.deliveryTime}
            </Text>
          </View>
          <Text style={[styles.category, { color: theme.colors.primary }]}>
            {business.category}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Button
            title="Call"
            onPress={handleCall}
            variant="outline"
            icon="phone"
            style={styles.actionButton}
          />
          <Button
            title="Directions"
            onPress={handleLocationPress}
            variant="outline"
            icon="map-marker"
            style={styles.actionButton}
          />
        </View>

        {/* Working Hours */}
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.sectionHeader}>
              <Icon source="clock-outline" size={20} color={theme.colors.primary} />
              <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
                Working Hours
              </Text>
            </View>
            <View style={styles.hoursList}>
              {['Mon-Fri', 'Saturday', 'Sunday'].map((day) => (
                <View key={day} style={styles.hoursRow}>
                  <Text style={[styles.dayText, { color: theme.colors.onSurface }]}>{day}</Text>
                  <Text style={[styles.hoursText, { color: theme.colors.onSurfaceVariant }]}>
                    9:00 AM - 10:00 PM
                  </Text>
                </View>
              ))}
            </View>
          </Card.Content>
        </Card>

        {/* About Section */}
        {business.description && (
          <Card style={styles.card}>
            <Card.Content>
              <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>About</Text>
              <Text style={[styles.description, { color: theme.colors.onSurfaceVariant }]}>
                {business.description}
              </Text>
            </Card.Content>
          </Card>
        )}

        {/* Location Map */}
        <Card style={styles.card}>
          <Card.Content>
            <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Location</Text>
            <MapPicker
              initialLocation={{
                latitude: 30.0444,
                longitude: 31.2357,
                address: 'Cairo, Egypt',
              }}
              onLocationSelected={(location) => {
                console.log('Location selected:', location);
              }}
            />
          </Card.Content>
        </Card>

        {/* Menu Items Section (if has menu) */}
        {hasMenu ? (
          <Card style={styles.card}>
            <Card.Content>
              <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Menu</Text>
              <View style={styles.menuItems}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <View key={index} style={styles.menuItem}>
                    <Image
                      source={{
                        uri: `https://picsum.photos/100/100?random=${index}`,
                      }}
                      style={styles.menuItemImage}
                    />
                    <View style={styles.menuItemInfo}>
                      <Text style={[styles.menuItemName, { color: theme.colors.onSurface }]}>
                        Menu Item {index + 1}
                      </Text>
                      <Text
                        style={[styles.menuItemPrice, { color: theme.colors.primary }]}
                      >
                        ${(10 + index * 5).toFixed(2)}
                      </Text>
                    </View>
                    <Button
                      title="Add"
                      onPress={() => {}}
                      variant="primary"
                      style={styles.addButton}
                    />
                  </View>
                ))}
              </View>
            </Card.Content>
          </Card>
        ) : (
          /* Text/Voice Order Section (if no menu) */
          <Card style={styles.card}>
            <Card.Content>
              <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
                Place Your Order
              </Text>
              <Text style={[styles.description, { color: theme.colors.onSurfaceVariant }]}>
                This business doesn't have a menu. Describe what you'd like to order.
              </Text>

              {/* Text Order */}
              <View style={styles.orderSection}>
                <Text style={[styles.orderLabel, { color: theme.colors.onSurface }]}>
                  Order Description
                </Text>
                <View style={[styles.textInputContainer, { borderColor: theme.colors.outline }]}>
                  <Text
                    style={[styles.textInput, { color: theme.colors.onSurface }]}
                    onPress={() => {
                      Alert.prompt('Order Description', 'Enter your order details', [
                        { text: 'Cancel', style: 'cancel' },
                        {
                          text: 'OK',
                          onPress: (text) => setOrderText(text || ''),
                        },
                      ]);
                    }}
                  >
                    {orderText || 'Describe what you want to order...'}
                  </Text>
                </View>
              </View>

              {/* Voice Order */}
              <View style={styles.orderSection}>
                <Text style={[styles.orderLabel, { color: theme.colors.onSurface }]}>
                  Or Record Your Order
                </Text>
                <VoiceRecorder
                  onRecordingComplete={(uri, duration) => {
                    console.log('Voice order recorded:', uri, duration);
                    Alert.alert('Order Recorded', `Recording duration: ${duration} seconds`);
                  }}
                />
              </View>
            </Card.Content>
          </Card>
        )}

        {/* Order Button */}
        <Button
          title={hasMenu ? 'View Cart' : 'Place Order'}
          onPress={() => {}}
          variant="primary"
          fullWidth
          style={styles.orderButton}
        />
      </ScrollContainer>
    </Screen>
  );
});


