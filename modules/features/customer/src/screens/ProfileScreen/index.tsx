import { Screen, ScrollContainer, Button, ImagePicker } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Alert } from 'react-native';
import { Icon, Card, List, Switch, Menu, Divider } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { useNavigation } from '@react-navigation/native';
import type { CustomerTabsScreenProps, CustomerStackScreenProps } from '../../navigation';
import { logout } from '@modules/features-auth';
import { removeTokensStorage } from '@modules/features-auth';
import { useTranslation } from 'react-i18next';
import { TranslationNamespaces } from '@modules/localization';
import { reset } from '@modules/navigation';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const { t, i18n } = useTranslation(TranslationNamespaces.COMMON);
  const dispatch = useAppDispatch();
  const navigation = useNavigation<CustomerTabsScreenProps<'profile'>['navigation']>();
  const stackNavigation = navigation.getParent<CustomerStackScreenProps<'addresses'>['navigation']>();
  const user = useAppSelector(state => state.user.user);
  const [avatarUri, setAvatarUri] = React.useState<string | undefined>(undefined);
  const [languageMenuVisible, setLanguageMenuVisible] = React.useState(false);

  const handleLogout = async () => {
    Alert.alert(
      t('logout'),
      t('confirmLogout'),
      [
        { text: t('cancel'), style: 'cancel' },
        {
          text: t('logout'),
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

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    setLanguageMenuVisible(false);
  };

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
  ];

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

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
            {avatarUri ? (
              <View style={styles.avatarImage}>
                <Icon source="account" size={48} color={theme.colors.primary} />
              </View>
            ) : (
              <Icon source="account" size={48} color={theme.colors.primary} />
            )}
            <View style={[styles.editAvatarBadge, { backgroundColor: theme.colors.primary }]}>
              <Icon source="camera" size={16} color={theme.colors.onPrimary} />
            </View>
          </TouchableOpacity>
          <Text style={[styles.name, { color: theme.colors.onSurface }]}>
            {user?.name || 'User'}
          </Text>
          <Text style={[styles.phone, { color: theme.colors.onSurfaceVariant }]}>
            {user?.phone || ''}
          </Text>
          {user?.email && (
            <Text style={[styles.email, { color: theme.colors.onSurfaceVariant }]}>
              {user.email}
            </Text>
          )}
        </View>

        {/* Menu Items */}
        <Card style={[styles.menuCard, { backgroundColor: theme.colors.surface }]}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              // Navigate to edit profile
            }}
          >
            <View style={styles.menuItemLeft}>
              <Icon source="pencil" size={24} color={theme.colors.primary} />
              <Text style={[styles.menuItemText, { color: theme.colors.onSurface }]}>
                Edit Profile
              </Text>
            </View>
            <Icon source="chevron-right" size={20} color={theme.colors.onSurfaceVariant} />
          </TouchableOpacity>

          <Divider />

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              stackNavigation?.navigate('addresses');
            }}
          >
            <View style={styles.menuItemLeft}>
              <Icon source="map-marker" size={24} color={theme.colors.primary} />
              <Text style={[styles.menuItemText, { color: theme.colors.onSurface }]}>
                My Addresses
              </Text>
            </View>
            <Icon source="chevron-right" size={20} color={theme.colors.onSurfaceVariant} />
          </TouchableOpacity>

          <Divider />

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              navigation.navigate('orders');
            }}
          >
            <View style={styles.menuItemLeft}>
              <Icon source="history" size={24} color={theme.colors.primary} />
              <Text style={[styles.menuItemText, { color: theme.colors.onSurface }]}>
                Order History
              </Text>
            </View>
            <Icon source="chevron-right" size={20} color={theme.colors.onSurfaceVariant} />
          </TouchableOpacity>

          <Divider />

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => {
              navigation.navigate('favorites');
            }}
          >
            <View style={styles.menuItemLeft}>
              <Icon source="heart" size={24} color={theme.colors.primary} />
              <Text style={[styles.menuItemText, { color: theme.colors.onSurface }]}>
                Favorites
              </Text>
            </View>
            <Icon source="chevron-right" size={20} color={theme.colors.onSurfaceVariant} />
          </TouchableOpacity>
        </Card>

        {/* Settings */}
        <Card style={[styles.menuCard, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Icon source="translate" size={24} color={theme.colors.primary} />
              <Text style={[styles.menuItemText, { color: theme.colors.onSurface }]}>
                Language
              </Text>
            </View>
            <Menu
              visible={languageMenuVisible}
              onDismiss={() => setLanguageMenuVisible(false)}
              anchor={
                <TouchableOpacity
                  onPress={() => setLanguageMenuVisible(true)}
                  style={styles.languageButton}
                >
                  <Text style={[styles.languageText, { color: theme.colors.primary }]}>
                    {currentLanguage.label}
                  </Text>
                  <Icon source="chevron-down" size={20} color={theme.colors.primary} />
                </TouchableOpacity>
              }
            >
              {languages.map(lang => (
                <Menu.Item
                  key={lang.code}
                  onPress={() => handleLanguageChange(lang.code)}
                  title={lang.label}
                />
              ))}
            </Menu>
          </View>

          <Divider />

          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Icon source="bell" size={24} color={theme.colors.primary} />
              <Text style={[styles.menuItemText, { color: theme.colors.onSurface }]}>
                Notifications
              </Text>
            </View>
            <Switch value={true} onValueChange={() => {}} />
          </View>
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
