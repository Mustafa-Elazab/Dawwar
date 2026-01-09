import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import CustomerTabs from './CustomerTabs';
import {
  BusinessListScreen,
  BusinessDetailScreen,
  CartScreen,
  CheckoutScreen,
  OrderConfirmationScreen,
  OrderDetailScreen,
  OrderTrackingScreen,
  AddressesScreen,
  AddAddressScreen,
  EditAddressScreen,
} from '../screens';
import type { CustomerStackParamList } from './CustomerStack.types';

const Stack = createNativeStackNavigator<CustomerStackParamList>();

export default React.memo(() => {
  return (
    <Stack.Navigator
      id="CustomerStack"
      initialRouteName="customerTabs"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="customerTabs" component={CustomerTabs} />
      <Stack.Screen name="businessList" component={BusinessListScreen} />
      <Stack.Screen name="businessDetail" component={BusinessDetailScreen} />
      <Stack.Screen name="cart" component={CartScreen} />
      <Stack.Screen name="checkout" component={CheckoutScreen} />
      <Stack.Screen name="orderConfirmation" component={OrderConfirmationScreen} />
      <Stack.Screen name="orderDetail" component={OrderDetailScreen} />
      <Stack.Screen name="orderTracking" component={OrderTrackingScreen} />
      <Stack.Screen name="addresses" component={AddressesScreen} />
      <Stack.Screen name="addAddress" component={AddAddressScreen} />
      <Stack.Screen name="editAddress" component={EditAddressScreen} />
    </Stack.Navigator>
  );
});
