import { ResponsiveDimensions } from '@modules/utils';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  contentContainer: {
    width: ResponsiveDimensions.percentWidth(100),
    paddingHorizontal: ResponsiveDimensions.percentWidth(5),
  },
});

export default styles;
