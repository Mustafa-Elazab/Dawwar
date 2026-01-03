import { HookFormTextInput } from '@modules/components';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import type { FormValues } from './types';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);

  return (
    <HookFormTextInput<FormValues>
      name="address"
      rules={{
        required: translate('addressRequired'),
      }}
      textInputProps={{
        label: translate('address'),
        placeholder: translate('addressPlaceholder'),
        multiline: true,
        numberOfLines: 3,
      }}
    />
  );
});

