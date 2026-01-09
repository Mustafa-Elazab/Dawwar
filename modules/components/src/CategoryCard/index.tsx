import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Text } from 'react-native-paper';
import { Card } from 'react-native-paper';
import { Icon } from 'react-native-paper';
import type { Props } from './types';

export default React.memo((props: Props) => {
  const { name, image, icon, onPress, style, imageStyle } = props;
  const theme = useAppTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <Card style={[styles.card, style]} mode="elevated">
        <Card.Content style={styles.content}>
          {image ? (
            <Image
              source={typeof image === 'string' ? { uri: image } : image}
              style={[styles.image, imageStyle]}
              resizeMode="cover"
            />
          ) : icon ? (
            <View style={[styles.iconContainer, { backgroundColor: theme.colors.primaryContainer }]}>
              <Icon source={icon} size={32} color={theme.colors.primary} />
            </View>
          ) : null}
          <Text variant="bodyMedium" style={styles.name} numberOfLines={2}>
            {name}
          </Text>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    margin: 4,
    borderRadius: 16,
    width: 100,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  content: {
    alignItems: 'center',
    padding: 16,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginBottom: 10,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  name: {
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 13,
  },
});

