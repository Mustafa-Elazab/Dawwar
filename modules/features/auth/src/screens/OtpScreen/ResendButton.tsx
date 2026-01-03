import { Button, Text } from '@eslam-elmeniawy/react-native-common-components';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import styles from './styles';
import useResendOtp from './useResendOtp';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);
  const { isResending, resendCooldown, onResendPress, canResend } =
    useResendOtp();

  return (
    <View style={styles.resendContainer}>
      {isResending ? (
        <ActivityIndicator size="small" />
      ) : (
        <>
          <Text variant="bodyMedium" style={styles.resendText}>
            {translate('didNotReceiveCode')}
          </Text>
          {canResend ? (
            <Button
              text={translate('resend')}
              mode="text"
              onPress={onResendPress}
              style={styles.resendButton}
            />
          ) : (
            <Text variant="bodyMedium" style={styles.cooldownText}>
              {translate('resendIn', { seconds: resendCooldown })}
            </Text>
          )}
        </>
      )}
    </View>
  );
});

