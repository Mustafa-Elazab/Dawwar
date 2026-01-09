import type { StyleProp, ViewStyle, ImageStyle } from 'react-native';

export interface Props {
  imageUri?: string;
  onImageSelected: (uri: string) => void;
  placeholder?: string;
  compressQuality?: number;
  maxWidth?: number;
  maxHeight?: number;
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  aspect?: [number, number];
}


