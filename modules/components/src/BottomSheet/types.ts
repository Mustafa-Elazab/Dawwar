import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

export interface Props {
  visible: boolean;
  onDismiss: () => void;
  children: ReactNode;
  title?: string;
  snapPoints?: string[];
  style?: StyleProp<ViewStyle>;
}


