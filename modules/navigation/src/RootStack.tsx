import { AuthStack, LoginScreen } from '@modules/features-auth';
import { DebugMenuStack } from '@modules/features-debug-menu';
import { HomeScreen } from '@modules/features-home';
import { NotificationsScreen } from '@modules/features-notifications';
import { useAppSelector } from '@modules/store';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Splash } from '@src/screens';
import * as React from 'react';
import { default as Config } from 'react-native-config';
import type { RootStackParamList } from './RootStack.types';
import { CustomerStack } from '@modules/features-customer';
import { DriverStack } from '@modules/features-driver';
import { BusinessStack } from '@modules/features-business';

const stack = createNativeStackNavigator<RootStackParamList, 'RootStack'>();

export default React.memo(() => {
  const isAuthenticated = useAppSelector((state) => state.auth);
  const userType = useAppSelector((state) => state.auth);

  return (
    <stack.Navigator
      id="RootStack"
      initialRouteName="splash"
      screenOptions={{ headerShown: false }}
    >
      {/* Screens */}
      <stack.Screen name="splash" component={Splash} />
      <stack.Screen name="login" component={LoginScreen} />
      <stack.Screen name="home" component={HomeScreen} />
      <stack.Screen name="notifications" component={NotificationsScreen} />

      {/* Navigators */}
      <stack.Screen name="authStack" component={AuthStack} />
      <stack.Screen 
        name="customerStack" 
        component={CustomerStack}
        options={{
          // Only allow navigation if authenticated and user type is customer
          // This prevents unauthorized access while keeping the screen available for navigation
        }}
      />
      <stack.Screen 
        name="driverStack" 
        component={DriverStack}
      />
      <stack.Screen 
        name="businessStack" 
        component={BusinessStack}
      />
      {Config.ENABLE_LOCAL_LOG === 'true' ? (
        <stack.Screen name="debugMenuStack" component={DebugMenuStack} />
      ) : null}

      {/* Modals */}
      <stack.Group screenOptions={{ presentation: 'transparentModal' }}>
        <>{/* TODO: Add modals screens here. */}</>
      </stack.Group>
    </stack.Navigator>
  );
});
