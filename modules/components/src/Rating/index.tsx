import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-paper';
import { Text } from 'react-native-paper';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const {
    rating,
    maxRating = 5,
    size = 24,
    readonly = false,
    onRatingChange,
    showLabel = false,
    style,
  } = props;
  const theme = useAppTheme();

  const handlePress = (index: number) => {
    if (!readonly && onRatingChange) {
      onRatingChange(index + 1);
    }
  };

  return (
    <View style={[styles.container, style]}>
      {Array.from({ length: maxRating }).map((_, index) => {
        const isFilled = index < Math.floor(rating);
        const isHalf = index === Math.floor(rating) && rating % 1 >= 0.5;

        return (
          <TouchableOpacity
            key={index}
            onPress={() => handlePress(index)}
            disabled={readonly}
            activeOpacity={readonly ? 1 : 0.7}
          >
            <Icon
              source={isFilled || isHalf ? 'star' : 'star-outline'}
              size={size}
              color={isFilled || isHalf ? theme.colors.primary : theme.colors.outline}
            />
          </TouchableOpacity>
        );
      })}
      {showLabel && (
        <Text variant="bodyMedium" style={styles.label}>
          {rating.toFixed(1)}
        </Text>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    marginLeft: 8,
  },
});

