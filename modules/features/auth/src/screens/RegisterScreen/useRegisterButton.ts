import { useAppDispatch, useAppSelector } from '@modules/store';
import { TranslationNamespaces } from '@modules/localization';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { setTokens } from '../../store';
import { setUser } from '@modules/features-profile';
import { useRegisterApi } from '../../api';
import { setTokens as setTokensStorage } from '../../storage';
import type { FormValues } from './types';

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
      
      // Store tokens securely
      await setTokensStorage(data.accessToken, data.refreshToken);
      
      // Update Redux state
      dispatch(setTokens({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      }));
      dispatch(setUser(data.user));
      
      // Navigation will be handled by RootNavigator based on auth state
    },
    onError: error => {
      console.error(getLogMessage('Error registering'), error);
    },
  });

  const onRegisterPress = React.useCallback(
    (formValues: FormValues) => {
      console.info(getLogMessage('onRegisterPress'), formValues);
      if (!phoneNumber || !userType) {
        console.error(getLogMessage('Phone number or user type missing'));
        return;
      }

      registerMutation.mutate({
        phoneNumber,
        userType,
        ...formValues,
      });
    },
    [phoneNumber, userType, registerMutation],
  );

  return {
    isRegistering: registerMutation.isPending,
    onRegisterPress,
  };
}

