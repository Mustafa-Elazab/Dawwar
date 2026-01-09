import { useAppDispatch } from '@modules/store';
import { TranslationNamespaces } from '@modules/localization';
import { useNavigation } from '@react-navigation/native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { setPhoneNumber } from '../../store';
import { useSendOtpApi } from '../../api';
import type { AuthStackScreenProps } from '../../navigation';
import type { FormValues } from './types';

const getLogMessage = (message: string) =>
  `## PhoneNumberScreen::usePhoneNumberButton:: ${message}`;

export default function usePhoneNumberButton() {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);
  const dispatch = useAppDispatch();
  const navigation = useNavigation<AuthStackScreenProps<'phoneNumber'>['navigation']>();

  const sendOtpMutation = useSendOtpApi({
    onSuccess: data => {
      console.info(getLogMessage('OTP sent successfully'), data);
      dispatch(setPhoneNumber(data.phoneNumber));
      navigation.navigate('otp');
    },
    onError: error => {
      console.error(getLogMessage('Error sending OTP'), error);
    },
  });

  const onContinuePress = React.useCallback(
    (formValues: FormValues) => {
      console.info(getLogMessage('onContinuePress'), formValues);
      const phoneNumber = formValues.phoneNumber.startsWith('0')
        ? formValues.phoneNumber
        : `0${formValues.phoneNumber}`;

      sendOtpMutation.mutate({ body: { phoneNumber: phoneNumber } });
    },
    [sendOtpMutation],
  );

  return {
    isSendingOtp: sendOtpMutation.isPending,
    onContinuePress,
  };
}
