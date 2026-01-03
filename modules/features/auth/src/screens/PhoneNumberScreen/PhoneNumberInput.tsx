import { HookFormTextInput } from '@modules/components';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import type { FormValues } from './types';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);

  return (
    <HookFormTextInput<FormValues>
      name="phoneNumber"
      rules={{
        required: translate('phoneNumberRequired'),
        pattern: {
          value: /^(01)[0-2,5]{1}[0-9]{8}$/,
          message: translate('phoneNumberInvalid'),
        },
      }}
      textInputProps={{
        label: translate('phoneNumber'),
        placeholder: translate('phoneNumberPlaceholder'),
        keyboardType: 'phone-pad',
        maxLength: 11,
      }}
    />
  );
});

