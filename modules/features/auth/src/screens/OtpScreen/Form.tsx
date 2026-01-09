import * as React from 'react';
import { useForm, FormProvider, useWatch } from 'react-hook-form';
import OtpInput from './OtpInput';
import ResendButton from './ResendButton';
import VerifyButton from './VerifyButton';
import type { FormValues } from './types';
import useOtpButton from './useOtpButton';

export default React.memo(() => {
  // #region Form
  const formMethods = useForm<FormValues>({
    defaultValues: { otp: '' },
  });
  // #endregion

  // Watch OTP value for auto-submit
  const otpValue = useWatch({ control: formMethods.control, name: 'otp' });
  const { autoSubmit, isVerifying } = useOtpButton();
  const hasAutoSubmitted = React.useRef(false);

  // Auto-submit when OTP is complete
  React.useEffect(() => {
    if (otpValue && otpValue.length === 6 && !hasAutoSubmitted.current && !isVerifying) {
      // Small delay to ensure form state is updated
      const timer = setTimeout(() => {
        formMethods.trigger('otp').then(isValid => {
          if (isValid && !hasAutoSubmitted.current) {
            hasAutoSubmitted.current = true;
            autoSubmit(otpValue);
          }
        });
      }, 200);
      return () => clearTimeout(timer);
    } else if (otpValue.length < 6) {
      // Reset flag when OTP is cleared
      hasAutoSubmitted.current = false;
    }
  }, [otpValue, autoSubmit, formMethods, isVerifying]);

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

