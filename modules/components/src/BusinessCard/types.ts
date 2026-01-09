import type { StyleProp, ViewStyle, ImageStyle } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

export interface Props {
  name: string;
  image?: ImageSourcePropType | string;
  category?: string;
  rating?: number;
  distance?: string;
  deliveryTime?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
}


