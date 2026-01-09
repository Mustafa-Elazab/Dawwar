import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import type { Props, OrderStatus } from './types';

export default React.memo((props: Props) => {
  const { status, style, textStyle } = props;
  const theme = useAppTheme();

  const getStatusConfig = (statusValue: string) => {
    const statusMap: Record<
      string,
      { label: string; backgroundColor: string; textColor: string }
    > = {
      pending: {
        label: 'Pending',
        backgroundColor: theme.colors.surfaceVariant,
        textColor: theme.colors.onSurfaceVariant,
      },
      confirmed: {
        label: 'Confirmed',
        backgroundColor: theme.colors.primaryContainer,
        textColor: theme.colors.onPrimaryContainer,
      },
      preparing: {
        label: 'Preparing',
        backgroundColor: theme.colors.secondaryContainer,
        textColor: theme.colors.onSecondaryContainer,
      },
      ready: {
        label: 'Ready',
        backgroundColor: theme.colors.tertiaryContainer,
        textColor: theme.colors.onTertiaryContainer,
      },
      on_the_way: {
        label: 'On the Way',
        backgroundColor: theme.colors.primaryContainer,
        textColor: theme.colors.onPrimaryContainer,
      },
      delivered: {
        label: 'Delivered',
        backgroundColor: '#E8F5E9',
        textColor: '#2E7D32',
      },
      cancelled: {
        label: 'Cancelled',
        backgroundColor: theme.colors.errorContainer,
        textColor: theme.colors.onErrorContainer,
      },
    };

    return (
      statusMap[statusValue] || {
        label: statusValue,
        backgroundColor: theme.colors.surfaceVariant,
        textColor: theme.colors.onSurfaceVariant,
      }
    );
  };

  const config = getStatusConfig(status);

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: config.backgroundColor,
        },
        style,
      ]}
    >
      <Text
        variant="labelSmall"
        style={[
          styles.text,
          {
            color: config.textColor,
          },
          textStyle,
        ]}
      >
        {config.label}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});

