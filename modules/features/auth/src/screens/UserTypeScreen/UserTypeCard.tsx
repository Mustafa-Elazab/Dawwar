import { Text } from '@eslam-elmeniawy/react-native-common-components';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';
import { Icon } from 'react-native-paper';
import { useAppTheme } from '@modules/theme';
import styles from './styles';
import type { UserTypeOption } from './types';

interface Props {
  userType: UserTypeOption;
  isSelected: boolean;
  onPress: () => void;
}

export default React.memo((props: Props) => {
  const { userType, isSelected, onPress } = props;
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);
  const theme = useAppTheme();

  const getIcon = () => {
    switch (userType) {
      case 'customer':
        return 'account';
      case 'driver':
        return 'car';
      case 'business_owner':
        return 'store';
      default:
        return 'account';
    }
  };

  const getTitle = () => {
    switch (userType) {
      case 'customer':
        return translate('customer');
      case 'driver':
        return translate('driver');
      case 'business_owner':
        return translate('businessOwner');
      default:
        return '';
    }
  };

  const getDescription = () => {
    switch (userType) {
      case 'customer':
        return translate('customerDescription');
      case 'driver':
        return translate('driverDescription');
      case 'business_owner':
        return translate('businessOwnerDescription');
      default:
        return '';
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.card,
        isSelected && {
          borderColor: theme.colors.primary,
          borderWidth: 2,
          backgroundColor: theme.colors.primaryContainer,
        },
      ]}
    >
      <Icon
        source={getIcon()}
        size={48}
        color={isSelected ? theme.colors.primary : theme.colors.onSurface}
      />
      <Text variant="titleMedium" style={styles.cardTitle}>
        {getTitle()}
      </Text>
      <Text variant="bodySmall" style={styles.cardDescription}>
        {getDescription()}
      </Text>
    </TouchableOpacity>
  );
});

