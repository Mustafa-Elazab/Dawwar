import * as React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import ContinueButton from './ContinueButton';
import PhoneNumberInput from './PhoneNumberInput';
import type { FormValues } from './types';

export default React.memo(() => {
  // #region Form
  const formMethods = useForm<FormValues>({
    defaultValues: { phoneNumber: '' },
  });
  // #endregion

  // #region UI
  return (
    <FormProvider {...formMethods}>
      <PhoneNumberInput />
      <ContinueButton />
    </FormProvider>
  );
  // #endregion
});


