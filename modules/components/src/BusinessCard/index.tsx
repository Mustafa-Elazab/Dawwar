import { Rating } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { Card } from 'react-native-paper';
import { Icon } from 'react-native-paper';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const {
    name,
    image,
    category,
    rating,
    distance,
    deliveryTime,
    onPress,
    style,
    imageStyle,
  } = props;
  const theme = useAppTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={[styles.card, style]} mode="elevated">
        {image && (
          <Card.Cover
            source={typeof image === 'string' ? { uri: image } : image}
            style={[styles.image, imageStyle]}
          />
        )}
        <Card.Content style={styles.content}>
          <Text variant="titleMedium" style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          {category && (
            <Text variant="bodySmall" style={styles.category}>
              {category}
            </Text>
          )}
          <View style={styles.footer}>
            {rating !== undefined && (
              <Rating rating={rating} size={16} readonly showLabel />
            )}
            <View style={styles.meta}>
              {distance && (
                <View style={styles.metaItem}>
                  <Icon source="map-marker" size={14} color={theme.colors.onSurfaceVariant} />
                  <Text variant="bodySmall" style={styles.metaText}>
                    {distance}
                  </Text>
                </View>
              )}
              {deliveryTime && (
                <View style={styles.metaItem}>
                  <Icon source="clock-outline" size={14} color={theme.colors.onSurfaceVariant} />
                  <Text variant="bodySmall" style={styles.metaText}>
                    {deliveryTime}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    margin: 8,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    height: 180,
    borderRadius: 0,
  },
  content: {
    padding: 16,
  },
  name: {
    marginBottom: 6,
    fontWeight: '700',
    fontSize: 16,
  },
  category: {
    marginBottom: 10,
    opacity: 0.6,
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  meta: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    opacity: 0.7,
    fontSize: 12,
  },
});

