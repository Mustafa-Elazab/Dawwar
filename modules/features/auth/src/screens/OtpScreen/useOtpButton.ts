import { useAppDispatch, useAppSelector } from '@modules/store';
import { TranslationNamespaces } from '@modules/localization';
import { useNavigation } from '@react-navigation/native';
import { Toast } from 'toastify-react-native';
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
        Toast.show({
          type: 'success',
          text1: translate('otpVerified'),
          text2: data.message || translate('otpVerifiedSuccess'),
        });
        dispatch(setOtpVerified(true));
        // Small delay to show toast before navigation
        setTimeout(() => {
          navigation.navigate('userType');
        }, 500);
      } else {
        Toast.show({
          type: 'error',
          text1: translate('otpVerificationFailed'),
          text2: data.message || translate('otpInvalid'),
        });
      }
    },
    onError: error => {
      console.error(getLogMessage('Error verifying OTP'), error);
      Toast.show({
        type: 'error',
        text1: translate('error'),
        text2: error?.errorMessage || translate('otpVerificationError'),
      });
    },
  });

  const onVerifyPress = React.useCallback(
    (formValues: FormValues) => {
      console.info(getLogMessage('onVerifyPress'), formValues);
      if (!phoneNumber) {
        console.error(getLogMessage('Phone number not found'));
        Toast.show({
          type: 'error',
          text1: translate('error'),
          text2: translate('phoneNumberNotFound'),
        });
        return;
      }

      if (!formValues.otp || formValues.otp.length !== 6) {
        Toast.show({
          type: 'error',
          text1: translate('error'),
          text2: translate('otpInvalid'),
        });
        return;
      }

      verifyOtpMutation.mutate({
        body: {
          otp: formValues.otp,
          phoneNumber: phoneNumber
        }
      });
    },
    [phoneNumber, verifyOtpMutation, translate],
  );

  // Auto-submit when OTP is complete
  const autoSubmit = React.useCallback(
    (otp: string) => {
      if (otp.length === 6 && phoneNumber && !verifyOtpMutation.isPending) {
        onVerifyPress({ otp });
      }
    },
    [phoneNumber, verifyOtpMutation.isPending, onVerifyPress],
  );

  return {
    isVerifying: verifyOtpMutation.isPending,
    onVerifyPress,
    autoSubmit,
  };
}

