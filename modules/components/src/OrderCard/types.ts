import type { StyleProp, ViewStyle } from 'react-native';
import type { OrderStatus } from '../StatusBadge/types';

export interface Props {
  orderId: string;
  businessName: string;
  items: string[];
  total: number;
  status: OrderStatus;
  orderDate: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}


