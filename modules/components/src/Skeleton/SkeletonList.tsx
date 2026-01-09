import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import Skeleton from './index';

interface SkeletonListProps {
  count?: number;
  itemHeight?: number;
  spacing?: number;
  showAvatar?: boolean;
}

export default React.memo<SkeletonListProps>(({ count = 5, itemHeight = 80, spacing = 12, showAvatar = false }) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: count }).map((_, index) => (
        <View key={index} style={[styles.item, { marginBottom: spacing }]}>
          {showAvatar && (
            <Skeleton width={itemHeight} height={itemHeight} variant="circular" style={styles.avatar} />
          )}
          <View style={styles.content}>
            <Skeleton width="70%" height={16} variant="text" style={styles.title} />
            <Skeleton width="50%" height={14} variant="text" style={styles.subtitle} />
            <Skeleton width="40%" height={14} variant="text" />
          </View>
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    marginRight: 12,
  },
  content: {
    flex: 1,
    gap: 8,
  },
  title: {
    marginBottom: 4,
  },
  subtitle: {
    marginBottom: 4,
  },
});


