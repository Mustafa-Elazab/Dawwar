import { Screen, ScrollContainer, Button, EmptyState } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Icon, Card, Chip } from 'react-native-paper';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <Text style={[styles.title, { color: theme.colors.onSurface }]}>
          Analytics Dashboard
        </Text>
        <EmptyState
          title="Analytics Coming Soon"
          message="Revenue charts, order analytics, popular items, and more will be available here"
        />
      </ScrollContainer>
    </Screen>
  );
});


