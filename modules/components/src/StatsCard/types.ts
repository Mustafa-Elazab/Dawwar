import type { StyleProp, ViewStyle } from 'react-native';

export interface Props {
  title: string;
  value: string | number;
  icon?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  style?: StyleProp<ViewStyle>;
}


