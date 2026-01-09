import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type CustomerTabsParamList = {
  home: undefined;
  orders: undefined;
  favorites: undefined;
  profile: undefined;
};

export type CustomerTabsScreenProps<T extends keyof CustomerTabsParamList> =
  BottomTabScreenProps<CustomerTabsParamList, T>;


