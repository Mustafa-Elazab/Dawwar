import type { StyleProp, ViewStyle, TextStyle } from 'react-native';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'on_the_way'
  | 'delivered'
  | 'cancelled';

export interface Props {
  status: OrderStatus | string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}


