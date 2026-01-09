import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import DriverTabs from './DriverTabs';
import ActiveDeliveryScreen from '../screens/ActiveDeliveryScreen';
import PayoutHistoryScreen from '../screens/PayoutHistoryScreen';
import type { DriverStackParamList } from './DriverStack.types';

const Stack = createNativeStackNavigator<DriverStackParamList>();

export default React.memo(() => {
  return (
    <Stack.Navigator
      id="DriverStack"
      initialRouteName="driverTabs"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="driverTabs" component={DriverTabs} />
      <Stack.Screen name="activeDelivery" component={ActiveDeliveryScreen} />
      <Stack.Screen name="payoutHistory" component={PayoutHistoryScreen} />
    </Stack.Navigator>
  );
});


