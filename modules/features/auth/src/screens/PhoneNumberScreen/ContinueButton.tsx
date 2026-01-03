import { Button } from '@eslam-elmeniawy/react-native-common-components';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator } from 'react-native-paper';
import styles from './styles';
import usePhoneNumberButton from './usePhoneNumberButton';
import type { FormValues } from './types';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);
  const { isSendingOtp, onContinuePress } = usePhoneNumberButton();

  // #region Form
  const { handleSubmit } = useFormContext<FormValues>();
  // #endregion

  // #region UI
  return isSendingOtp ? (
    <ActivityIndicator style={styles.loadingIndicator} />
  ) : (
    <Button
      text={translate('continue')}
      style={styles.continueButton}
      onPress={handleSubmit(onContinuePress)}
    />
  );
  // #endregion
});

