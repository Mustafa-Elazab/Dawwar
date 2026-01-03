import {
  PhoneNumberScreen,
  OtpScreen,
  UserTypeScreen,
  RegisterScreen,
} from '@modules/features-auth';
import { useAppSelector } from '@modules/store';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import type { AuthStackParamList } from './AuthStack.types';

const stack = createNativeStackNavigator<AuthStackParamList>();

export default React.memo(() => {
  const phoneNumber = useAppSelector(state => state.auth.phoneNumber);
  const isOtpVerified = useAppSelector(state => state.auth.isOtpVerified);
  const userType = useAppSelector(state => state.auth.userType);

  // Determine initial route based on auth flow state
  const getInitialRoute = (): keyof AuthStackParamList => {
    if (userType) {
      return 'register';
    }
    if (isOtpVerified) {
      return 'userType';
    }
    if (phoneNumber) {
      return 'otp';
    }
    return 'phoneNumber';
  };

  return (
    <stack.Navigator
      id="AuthStack"
      initialRouteName={getInitialRoute()}
      screenOptions={{ headerShown: false }}
    >
      <stack.Screen name="phoneNumber" component={PhoneNumberScreen} />
      <stack.Screen name="otp" component={OtpScreen} />
      <stack.Screen name="userType" component={UserTypeScreen} />
      <stack.Screen name="register" component={RegisterScreen} />
    </stack.Navigator>
  );
});

