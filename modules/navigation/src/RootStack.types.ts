import type { AuthStackParamList } from '@modules/features-auth';
import type { CustomerStackParamList } from '@modules/features-customer';
import type { DriverStackParamList } from '@modules/features-driver';
import type { BusinessStackParamList } from '@modules/features-business';
import type { DebugMenuStackParamList } from '@modules/features-debug-menu';
import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  splash: undefined;
  authStack: undefined | NavigatorScreenParams<AuthStackParamList>;
  customerStack: undefined | NavigatorScreenParams<CustomerStackParamList>;
  driverStack: undefined | NavigatorScreenParams<DriverStackParamList>;
  businessStack: undefined | NavigatorScreenParams<BusinessStackParamList>;
  debugMenuStack: undefined | NavigatorScreenParams<DebugMenuStackParamList>;
  login: undefined;
  home: undefined;
  notifications: undefined;
};

type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type { RootStackParamList, RootStackScreenProps };
