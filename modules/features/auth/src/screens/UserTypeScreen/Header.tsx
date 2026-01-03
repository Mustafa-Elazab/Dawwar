import { Text } from '@eslam-elmeniawy/react-native-common-components';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import styles from './styles';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);

  return (
    <View style={styles.header}>
      <Text variant="headlineMedium" style={styles.title}>
        {translate('selectUserType')}
      </Text>
      <Text variant="bodyLarge" style={styles.subtitle}>
        {translate('selectUserTypeDescription')}
      </Text>
    </View>
  );
});

