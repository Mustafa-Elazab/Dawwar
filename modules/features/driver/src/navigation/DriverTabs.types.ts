import type { NavigatorScreenParams } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { DriverStackParamList } from './DriverStack.types';

export type DriverTabsParamList = {
  dashboard: undefined;
  earnings: undefined;
  profile: undefined;
};

export type DriverTabsScreenProps<T extends keyof DriverTabsParamList> =
  BottomTabScreenProps<DriverTabsParamList, T>;


