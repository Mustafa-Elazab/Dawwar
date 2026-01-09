import type { StyleProp, ViewStyle } from 'react-native';

export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface Props {
  initialLocation?: Location;
  onLocationSelected: (location: Location) => void;
  style?: StyleProp<ViewStyle>;
}


