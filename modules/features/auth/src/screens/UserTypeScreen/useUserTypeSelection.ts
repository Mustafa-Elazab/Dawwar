import { useAppDispatch, useAppSelector } from '@modules/store';
import { useNavigation } from '@react-navigation/native';
import * as React from 'react';
import { setUserType } from '../../store';
import type { AuthStackScreenProps } from '../../navigation';
import type { UserTypeOption } from './types';

const getLogMessage = (message: string) =>
  `## UserTypeScreen::useUserTypeSelection:: ${message}`;

export default function useUserTypeSelection() {
  const dispatch = useAppDispatch();
  const userType = useAppSelector(state => state.auth.userType);
  const navigation = useNavigation<AuthStackScreenProps<'userType'>['navigation']>();
  const [selectedType, setSelectedType] = React.useState<
    UserTypeOption | undefined
  >(userType);

  const onUserTypeSelect = React.useCallback(
    (userTypeOption: UserTypeOption) => {
      console.info(getLogMessage('onUserTypeSelect'), userTypeOption);
      setSelectedType(userTypeOption);
      dispatch(setUserType(userTypeOption));
      navigation.navigate('register');
    },
    [dispatch, navigation],
  );

  return {
    selectedType,
    onUserTypeSelect,
  };
}

