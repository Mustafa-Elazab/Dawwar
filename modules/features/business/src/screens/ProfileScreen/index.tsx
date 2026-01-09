import { Screen, ScrollContainer, Button, EmptyState } from '@modules/components';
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
          Business Profile
        </Text>
        <EmptyState
          title="Profile Editor Coming Soon"
          message="Business name, logo, photos, category, description, working hours, location, and more will be available here"
        />
      </ScrollContainer>
    </Screen>
  );
});


