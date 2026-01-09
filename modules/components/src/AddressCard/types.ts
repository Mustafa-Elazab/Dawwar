import type { StyleProp, ViewStyle } from 'react-native';

export interface Props {
  title: string;
  address: string;
  isDefault?: boolean;
  onPress?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  style?: StyleProp<ViewStyle>;
}


