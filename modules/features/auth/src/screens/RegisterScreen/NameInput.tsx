import { HookFormTextInput } from '@modules/components';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import type { FormValues } from './types';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);

  return (
    <HookFormTextInput<FormValues>
      name="name"
      rules={{
        required: translate('nameRequired'),
        minLength: {
          value: 2,
          message: translate('nameMinLength'),
        },
      }}
      textInputProps={{
        label: translate('fullName'),
        placeholder: translate('fullNamePlaceholder'),
        autoCapitalize: 'words',
      }}
    />
  );
});

