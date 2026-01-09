import type { StyleProp, ViewStyle } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

export interface Props {
  title: string;
  message?: string;
  illustration?: ImageSourcePropType | string;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
}


