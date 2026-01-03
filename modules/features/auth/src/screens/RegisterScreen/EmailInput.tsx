import { HookFormTextInput } from '@modules/components';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import type { FormValues } from './types';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);

  return (
    <HookFormTextInput<FormValues>
      name="email"
      rules={{
        pattern: {
          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
          message: translate('emailInvalid'),
        },
      }}
      textInputProps={{
        label: translate('email'),
        placeholder: translate('emailPlaceholder'),
        keyboardType: 'email-address',
        autoCapitalize: 'none',
      }}
    />
  );
});

