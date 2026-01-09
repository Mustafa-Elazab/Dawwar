import { Button } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { Icon } from 'react-native-paper';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const {
    title,
    message,
    illustration,
    actionLabel,
    onAction,
    style,
  } = props;
  const theme = useAppTheme();

  return (
    <View style={[styles.container, style]}>
      {illustration ? (
        typeof illustration === 'string' ? (
          <Icon source={illustration} size={120} color={theme.colors.onSurfaceVariant} />
        ) : (
          <Image source={illustration} style={styles.illustration} resizeMode="contain" />
        )
      ) : (
        <Icon source="inbox" size={120} color={theme.colors.onSurfaceVariant} />
      )}
      <Text variant="headlineSmall" style={styles.title}>
        {title}
      </Text>
      {message && (
        <Text variant="bodyMedium" style={styles.message}>
          {message}
        </Text>
      )}
      {onAction && actionLabel && (
        <Button
          title={actionLabel}
          onPress={onAction}
          variant="outline"
          style={styles.actionButton}
        />
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  illustration: {
    width: 200,
    height: 200,
    marginBottom: 24,
  },
  title: {
    marginTop: 24,
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    textAlign: 'center',
    marginBottom: 24,
    opacity: 0.7,
  },
  actionButton: {
    minWidth: 120,
  },
});

