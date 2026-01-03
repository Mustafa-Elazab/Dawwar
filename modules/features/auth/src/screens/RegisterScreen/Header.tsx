import { Text } from '@eslam-elmeniawy/react-native-common-components';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useAppSelector } from '@modules/store';
import styles from './styles';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);
  const userType = useAppSelector(state => state.auth.userType);

  const getTitle = () => {
    switch (userType) {
      case 'customer':
        return translate('registerAsCustomer');
      case 'driver':
        return translate('registerAsDriver');
      case 'business_owner':
        return translate('registerAsBusinessOwner');
      default:
        return translate('register');
    }
  };

  return (
    <View style={styles.header}>
      <Text variant="headlineMedium" style={styles.title}>
        {getTitle()}
      </Text>
      <Text variant="bodyLarge" style={styles.subtitle}>
        {translate('completeRegistration')}
      </Text>
    </View>
  );
});

