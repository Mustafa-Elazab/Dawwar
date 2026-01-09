import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import BusinessTabs from './BusinessTabs';
import OrderDetailScreen from '../screens/OrderDetailScreen';
import DriverAssignmentScreen from '../screens/DriverAssignmentScreen';
import ActiveOrdersScreen from '../screens/ActiveOrdersScreen';
import AddMenuItemScreen from '../screens/AddMenuItemScreen';
import EditMenuItemScreen from '../screens/EditMenuItemScreen';
import ReviewsScreen from '../screens/ReviewsScreen';
import type { BusinessStackParamList } from './BusinessStack.types';

const Stack = createNativeStackNavigator<BusinessStackParamList>();

export default React.memo(() => {
  return (
    <Stack.Navigator
      id="BusinessStack"
      initialRouteName="businessTabs"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="businessTabs" component={BusinessTabs} />
      <Stack.Screen name="orderDetail" component={OrderDetailScreen} />
      <Stack.Screen name="driverAssignment" component={DriverAssignmentScreen} />
      <Stack.Screen name="activeOrders" component={ActiveOrdersScreen} />
      <Stack.Screen name="addMenuItem" component={AddMenuItemScreen} />
      <Stack.Screen name="editMenuItem" component={EditMenuItemScreen} />
      <Stack.Screen name="reviews" component={ReviewsScreen} />
    </Stack.Navigator>
  );
});


