import * as React from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import OtpInput from './OtpInput';
import ResendButton from './ResendButton';
import VerifyButton from './VerifyButton';
import type { FormValues } from './types';

export default React.memo(() => {
  // #region Form
  const formMethods = useForm<FormValues>({
    defaultValues: { otp: '' },
  });
  // #endregion

  // #region UI
  return (
    <FormProvider {...formMethods}>
      <OtpInput />
      <VerifyButton />
      <ResendButton />
    </FormProvider>
  );
  // #endregion
});

