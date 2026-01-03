import { HookFormTextInput } from '@modules/components';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import type { FormValues } from './types';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);

  return (
    <HookFormTextInput<FormValues>
      name="otp"
      rules={{
        required: translate('otpRequired'),
        pattern: {
          value: /^\d{6}$/,
          message: translate('otpInvalid'),
        },
      }}
      textInputProps={{
        label: translate('otpCode'),
        placeholder: translate('otpPlaceholder'),
        keyboardType: 'number-pad',
        maxLength: 6,
        autoFocus: true,
      }}
    />
  );
});

