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
        name="licenseNumber"
        rules={{
          required: translate('licenseNumberRequired'),
        }}
        textInputProps={{
          label: translate('licenseNumber'),
          placeholder: translate('licenseNumberPlaceholder'),
        }}
      />
      <HookFormTextInput<FormValues>
        name="vehicleType"
        rules={{
          required: translate('vehicleTypeRequired'),
        }}
        textInputProps={{
          label: translate('vehicleType'),
          placeholder: translate('vehicleTypePlaceholder'),
        }}
      />
    </>
  );
});

