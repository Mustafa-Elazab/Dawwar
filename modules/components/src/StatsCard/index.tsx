import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { Card } from 'react-native-paper';
import { Icon } from 'react-native-paper';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const { title, value, icon, trend, style } = props;
  const theme = useAppTheme();

  return (
    <Card style={[styles.card, style]} mode="elevated">
      <Card.Content style={styles.content}>
        {icon && (
          <View style={[styles.iconContainer, { backgroundColor: theme.colors.primaryContainer }]}>
            <Icon source={icon} size={24} color={theme.colors.primary} />
          </View>
        )}
        <Text variant="headlineMedium" style={styles.value}>
          {value}
        </Text>
        <Text variant="bodyMedium" style={styles.title}>
          {title}
        </Text>
        {trend && (
          <View style={styles.trendContainer}>
            <Icon
              source={trend.isPositive ? 'trending-up' : 'trending-down'}
              size={16}
              color={trend.isPositive ? '#4CAF50' : theme.colors.error}
            />
            <Text
              variant="bodySmall"
              style={[
                styles.trend,
                { color: trend.isPositive ? '#4CAF50' : theme.colors.error },
              ]}
            >
              {trend.isPositive ? '+' : ''}
              {trend.value}%
            </Text>
          </View>
        )}
      </Card.Content>
    </Card>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    flex: 1,
    margin: 4,
  },
  content: {
    padding: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  value: {
    fontWeight: '700',
    marginBottom: 4,
  },
  title: {
    opacity: 0.7,
    marginBottom: 8,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trend: {
    fontWeight: '600',
  },
});

