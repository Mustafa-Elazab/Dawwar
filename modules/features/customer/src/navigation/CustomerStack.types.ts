import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { CustomerTabsParamList } from './CustomerTabs.types';

export type CustomerStackParamList = {
  customerTabs: undefined | NavigatorScreenParams<CustomerTabsParamList>;
  businessList: { category?: string; search?: string } | undefined;
  businessDetail: { businessId: string };
  cart: undefined;
  checkout: undefined;
  orderConfirmation: { orderId: string };
  orderDetail: { orderId: string };
  orderTracking: { orderId: string };
  addresses: undefined;
  addAddress: undefined;
  editAddress: { addressId: string };
};

export type CustomerStackScreenProps<T extends keyof CustomerStackParamList> =
  NativeStackScreenProps<CustomerStackParamList, T>;
