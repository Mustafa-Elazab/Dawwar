import { useAppDispatch, useAppSelector } from '@modules/store';
import { TranslationNamespaces } from '@modules/localization';
import { Toast } from 'toastify-react-native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { setTokens, setUserType } from '../../store';
import { useRegisterApi } from '../../api';
import { setTokensStorage } from '../../storage';
import type { FormValues } from './types';
import { reset } from '@modules/navigation';
import { setUser } from '@modules/features-profile';
import { saveUserData } from '@modules/utils';

const getLogMessage = (message: string) =>
  `## RegisterScreen::useRegisterButton:: ${message}`;

export default function useRegisterButton() {
  const { t: translate } = useTranslation(TranslationNamespaces.AUTH);
  const dispatch = useAppDispatch();
  const phoneNumber = useAppSelector(state => state.auth.phoneNumber);
  const userType = useAppSelector(state => state.auth.userType);

  const registerMutation = useRegisterApi({
    onSuccess: async data => {
      console.info(getLogMessage('Registration successful'), data);

      try {
        // Store tokens securely
        await setTokensStorage(data.accessToken, data.refreshToken);

        // Update Redux state
        dispatch(setTokens({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        }));
        
        // Save userType to auth store (ensure it persists)
        if (data.user.userType) {
          dispatch(setUserType(data.user.userType));
        }
        
        // Save user data to Redux and localStorage
        dispatch(setUser(data.user));
        saveUserData(data.user);

        // Show success toast
        Toast.show({
          type: 'success',
          text1: translate('registrationSuccessful'),
          text2: translate('welcomeMessage'),
        });

        // Wait a bit for Redux state to update and RootStack to re-render
        // Then navigate to the appropriate screen based on user type
        setTimeout(() => {
          if (userType === 'customer') {
            reset('customerStack');
          } else {
            reset('home');
          }
        }, 500);
      } catch (error) {
        console.error(getLogMessage('Error during registration completion'), error);
        Toast.show({
          type: 'error',
          text1: translate('error'),
          text2: translate('registrationError'),
        });
      }
    },
    onError: error => {
      console.error(getLogMessage('Error registering'), error);
      Toast.show({
        type: 'error',
        text1: translate('registrationFailed'),
        text2: error?.errorMessage || translate('registrationError'),
      });
    },
  });

  const onRegisterPress = React.useCallback(
    (formValues: FormValues) => {
      console.info(getLogMessage('onRegisterPress'), formValues);
      if (!phoneNumber || !userType) {
        console.error(getLogMessage('Phone number or user type missing'));
        Toast.show({
          type: 'error',
          text1: translate('error'),
          text2: translate('phoneNumberOrUserTypeMissing'),
        });
        return;
      }

      registerMutation.mutate({
        body: {
          phoneNumber,
          userType,
          ...formValues,
        },
      });
    },
    [phoneNumber, userType, registerMutation, translate],
  );

  return {
    isRegistering: registerMutation.isPending,
    onRegisterPress,
  };
}

