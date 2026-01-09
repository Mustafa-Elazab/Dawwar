import * as React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import type { ScrollViewProps as RNScrollViewProps } from 'react-native';
import styles from './styles';

export default React.memo((props: RNScrollViewProps) => {
  const { contentContainerStyle, children, ...restProps } = props;

  return (
    <ScrollView
      contentContainerStyle={StyleSheet.compose(
        styles.contentContainer,
        contentContainerStyle,
      )}
      {...restProps}
    >
      {children}
    </ScrollView>
  );
});
