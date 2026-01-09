import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { DriverTabsParamList } from './DriverTabs.types';

export type DriverStackParamList = {
  driverTabs: undefined | NavigatorScreenParams<DriverTabsParamList>;
  activeDelivery: { orderId: string };
  payoutHistory: undefined;
};

export type DriverStackScreenProps<T extends keyof DriverStackParamList> =
  NativeStackScreenProps<DriverStackParamList, T>;


