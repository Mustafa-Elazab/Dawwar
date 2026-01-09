import { useAppSelector } from '@modules/store';
import * as React from 'react';
import { useSendOtpApi } from '../../api';

const getLogMessage = (message: string) =>
  `## OtpScreen::useResendOtp:: ${message}`;

export default function useResendOtp() {
  const phoneNumber = useAppSelector(state => state.auth.phoneNumber);
  const [resendCooldown, setResendCooldown] = React.useState(0);

  const sendOtpMutation = useSendOtpApi({
    onSuccess: () => {
      console.info(getLogMessage('OTP resent successfully'));
      setResendCooldown(60); // 60 seconds cooldown
    },
    onError: error => {
      console.error(getLogMessage('Error resending OTP'), error);
    },
  });

  React.useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => {
        setResendCooldown(resendCooldown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  const onResendPress = React.useCallback(() => {
    if (!phoneNumber || resendCooldown > 0) {
      return;
    }

    console.info(getLogMessage('Resending OTP'));
    sendOtpMutation.mutate({ body: { phoneNumber: phoneNumber } });
  }, [phoneNumber, resendCooldown, sendOtpMutation]);

  return {
    isResending: sendOtpMutation.isPending,
    resendCooldown,
    onResendPress,
    canResend: resendCooldown === 0 && !sendOtpMutation.isPending,
  };
}


