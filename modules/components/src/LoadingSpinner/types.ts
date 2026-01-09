import type { StyleProp, ViewStyle } from 'react-native';

export type LoadingSpinnerSize = 'small' | 'medium' | 'large';

export interface Props {
  size?: LoadingSpinnerSize;
  fullScreen?: boolean;
  message?: string;
  style?: StyleProp<ViewStyle>;
}


