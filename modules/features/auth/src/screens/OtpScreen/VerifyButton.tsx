import { Button } from 'react-native-paper';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator } from 'react-native-paper';
import styles from './styles';
import useOtpButton from './useOtpButton';
import type { FormValues } from './types';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);
  const { isVerifying, onVerifyPress } = useOtpButton();

  // #region Form
  const { handleSubmit } = useFormContext<FormValues>();
  // #endregion

  // #region UI
  return isVerifying ? (
    <ActivityIndicator style={styles.loadingIndicator} />
  ) : (
    <Button
      mode="contained"
      style={styles.verifyButton}
      onPress={handleSubmit(onVerifyPress)}
    >
      {translate('verify')}
    </Button>
  );
  // #endregion
});

