import { Button } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { Icon } from 'react-native-paper';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const { message, onRetry, retryLabel = 'Retry', style, textStyle } = props;
  const theme = useAppTheme();

  return (
    <View style={[styles.container, style]}>
      <Icon source="alert-circle" size={48} color={theme.colors.error} />
      <Text variant="bodyLarge" style={[styles.message, textStyle]}>
        {message}
      </Text>
      {onRetry && (
        <Button
          title={retryLabel}
          onPress={onRetry}
          variant="outline"
          style={styles.retryButton}
        />
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  message: {
    marginTop: 16,
    marginBottom: 24,
    textAlign: 'center',
  },
  retryButton: {
    minWidth: 120,
  },
});

