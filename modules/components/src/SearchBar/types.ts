import type { StyleProp, ViewStyle } from 'react-native';

export interface Props {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onFocus?: () => void;
  onBlur?: () => void;
  debounceMs?: number;
  style?: StyleProp<ViewStyle>;
}


