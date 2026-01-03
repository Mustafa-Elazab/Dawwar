import { useAppDispatch, useAppSelector } from '@modules/store';
import { TranslationNamespaces } from '@modules/localization';
import { useNavigation } from '@react-navigation/native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { setOtpVerified } from '../../store';
import { useVerifyOtpApi } from '../../api';
import type { AuthStackScreenProps } from '../../navigation';
import type { FormValues } from './types';

const getLogMessage = (message: string) =>
  `## OtpScreen::useOtpButton:: ${message}`;

export default function useOtpButton() {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);
  const dispatch = useAppDispatch();
  const phoneNumber = useAppSelector(state => state.auth.phoneNumber);
  const navigation = useNavigation<AuthStackScreenProps<'otp'>['navigation']>();

  const verifyOtpMutation = useVerifyOtpApi({
    onSuccess: data => {
      console.info(getLogMessage('OTP verified successfully'), data);
      if (data.isVerified) {
        dispatch(setOtpVerified(true));
        navigation.navigate('userType');
      }
    },
    onError: error => {
      console.error(getLogMessage('Error verifying OTP'), error);
    },
  });

  const onVerifyPress = React.useCallback(
    (formValues: FormValues) => {
      console.info(getLogMessage('onVerifyPress'), formValues);
      if (!phoneNumber) {
        console.error(getLogMessage('Phone number not found'));
        return;
      }

      verifyOtpMutation.mutate({
        phoneNumber,
        otp: formValues.otp,
      });
    },
    [phoneNumber, verifyOtpMutation],
  );

  return {
    isVerifying: verifyOtpMutation.isPending,
    onVerifyPress,
  };
}

