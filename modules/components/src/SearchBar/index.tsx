import { SearchInput } from '@modules/components';
import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const { value, onChangeText, placeholder = 'Search...', debounceMs = 300, style, ...restProps } = props;

  return (
    <View style={[styles.container, style]}>
      <SearchInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        debounceMs={debounceMs}
        {...restProps}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});

