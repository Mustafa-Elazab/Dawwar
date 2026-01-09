import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BusinessTabsParamList } from './BusinessTabs.types';

export type BusinessStackParamList = {
  businessTabs: undefined | NavigatorScreenParams<BusinessTabsParamList>;
  orderDetail: { orderId: string };
  driverAssignment: { orderId: string };
  activeOrders: undefined;
  addMenuItem: { categoryId?: string };
  editMenuItem: { itemId: string };
  reviews: undefined;
};

export type BusinessStackScreenProps<T extends keyof BusinessStackParamList> =
  NativeStackScreenProps<BusinessStackParamList, T>;


