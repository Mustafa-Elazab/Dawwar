import type { StyleProp, ViewStyle } from 'react-native';

export interface Props {
  onRecordingComplete: (uri: string, duration: number) => void;
  maxDuration?: number; // in seconds
  style?: StyleProp<ViewStyle>;
}


