import { Screen, ScrollContainer, Rating, EmptyState } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Icon } from 'react-native-paper';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <Text style={[styles.title, { color: theme.colors.onSurface }]}>
          Reviews
        </Text>
        <EmptyState
          title="Reviews Coming Soon"
          message="Customer reviews, ratings, filtering, and reply functionality will be available here"
        />
      </ScrollContainer>
    </Screen>
  );
});


