import { HookFormTextInput } from '@modules/components';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import type { FormValues } from './types';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);

  return (
    <>
      <HookFormTextInput<FormValues>
        name="businessName"
        rules={{
          required: translate('businessNameRequired'),
        }}
        textInputProps={{
          label: translate('businessName'),
          placeholder: translate('businessNamePlaceholder'),
        }}
      />
      <HookFormTextInput<FormValues>
        name="businessType"
        rules={{
          required: translate('businessTypeRequired'),
        }}
        textInputProps={{
          label: translate('businessType'),
          placeholder: translate('businessTypePlaceholder'),
        }}
      />
      <HookFormTextInput<FormValues>
        name="taxId"
        rules={{
          required: translate('taxIdRequired'),
        }}
        textInputProps={{
          label: translate('taxId'),
          placeholder: translate('taxIdPlaceholder'),
          keyboardType: 'numeric',
        }}
      />
    </>
  );
});

