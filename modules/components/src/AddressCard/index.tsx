import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import { Card } from 'react-native-paper';
import { Icon, IconButton } from 'react-native-paper';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const { title, address, isDefault = false, onPress, onEdit, onDelete, style } = props;
  const theme = useAppTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={[styles.card, style]} mode="elevated">
        <Card.Content>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              {isDefault && (
                <View style={[styles.badge, { backgroundColor: theme.colors.primaryContainer }]}>
                  <Text variant="labelSmall" style={{ color: theme.colors.primary }}>
                    Default
                  </Text>
                </View>
              )}
              <Text variant="titleMedium" style={styles.title}>
                {title}
              </Text>
            </View>
            <View style={styles.actions}>
              {onEdit && (
                <IconButton icon="pencil" size={20} onPress={onEdit} />
              )}
              {onDelete && (
                <IconButton icon="delete" size={20} onPress={onDelete} iconColor={theme.colors.error} />
              )}
            </View>
          </View>

          <View style={styles.addressContainer}>
            <Icon source="map-marker" size={20} color={theme.colors.primary} />
            <Text variant="bodyMedium" style={styles.address}>
              {address}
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  title: {
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  address: {
    flex: 1,
    opacity: 0.8,
  },
});

