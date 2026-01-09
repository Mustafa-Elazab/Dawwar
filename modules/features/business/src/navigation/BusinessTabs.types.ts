import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type BusinessTabsParamList = {
  dashboard: undefined;
  orders: undefined;
  menu: undefined;
  analytics: undefined;
  profile: undefined;
};

export type BusinessTabsScreenProps<T extends keyof BusinessTabsParamList> =
  BottomTabScreenProps<BusinessTabsParamList, T>;


