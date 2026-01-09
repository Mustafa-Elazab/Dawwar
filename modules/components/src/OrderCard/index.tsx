import { StatusBadge } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import { Card } from 'react-native-paper';
import { Icon } from 'react-native-paper';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const { orderId, businessName, items, total, status, orderDate, onPress, style } = props;
  const theme = useAppTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={[styles.card, style]} mode="elevated">
        <Card.Content>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Text variant="titleMedium" style={styles.orderId}>
                Order #{orderId}
              </Text>
              <Text variant="bodyMedium" style={styles.businessName}>
                {businessName}
              </Text>
            </View>
            <StatusBadge status={status} />
          </View>

          <View style={styles.itemsContainer}>
            {items.slice(0, 2).map((item, index) => (
              <Text key={index} variant="bodySmall" style={styles.item} numberOfLines={1}>
                • {item}
              </Text>
            ))}
            {items.length > 2 && (
              <Text variant="bodySmall" style={styles.moreItems}>
                +{items.length - 2} more items
              </Text>
            )}
          </View>

          <View style={styles.footer}>
            <View style={styles.dateContainer}>
              <Icon source="calendar" size={16} color={theme.colors.onSurfaceVariant} />
              <Text variant="bodySmall" style={styles.date}>
                {orderDate}
              </Text>
            </View>
            <Text variant="titleMedium" style={styles.total}>
              ${total.toFixed(2)}
            </Text>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    margin: 8,
    borderRadius: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  headerLeft: {
    flex: 1,
    marginRight: 8,
  },
  orderId: {
    fontWeight: '600',
    marginBottom: 4,
  },
  businessName: {
    opacity: 0.7,
  },
  itemsContainer: {
    marginBottom: 12,
  },
  item: {
    opacity: 0.8,
    marginBottom: 4,
  },
  moreItems: {
    opacity: 0.6,
    fontStyle: 'italic',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  date: {
    opacity: 0.7,
  },
  total: {
    fontWeight: '600',
  },
});

