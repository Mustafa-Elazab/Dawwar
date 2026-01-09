import type { StyleProp, ViewStyle, TextStyle } from 'react-native';

export interface Props {
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}


