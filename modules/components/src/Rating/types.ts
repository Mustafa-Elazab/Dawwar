import type { StyleProp, ViewStyle } from 'react-native';

export interface Props {
  rating: number;
  maxRating?: number;
  size?: number;
  readonly?: boolean;
  onRatingChange?: (rating: number) => void;
  showLabel?: boolean;
  style?: StyleProp<ViewStyle>;
}


