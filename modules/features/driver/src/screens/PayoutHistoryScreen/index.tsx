import { Screen, ScrollContainer, StatusBadge, EmptyState } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, FlatList, TouchableOpacity } from 'react-native';
import { Icon, Card } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import type { DriverStackScreenProps } from '../../navigation';
import { useGetPayoutsApi } from '../../api';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<DriverStackScreenProps<'payoutHistory'>['navigation']>();
  const { data, isLoading } = useGetPayoutsApi();

  const payouts = data?.payouts || [];

  if (isLoading) {
    return (
      <Screen>
        <ScrollContainer style={styles.container}>
          <EmptyState title="Loading payouts..." />
        </ScrollContainer>
      </Screen>
    );
  }

  if (payouts.length === 0) {
    return (
      <Screen>
        <ScrollContainer style={styles.container}>
          <EmptyState
            title="No payout history"
            message="Your payout requests will appear here"
          />
        </ScrollContainer>
      </Screen>
    );
  }

  const renderPayout = ({ item }: { item: typeof payouts[0] }) => (
    <Card style={[styles.payoutCard, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.payoutHeader}>
        <View style={styles.payoutInfo}>
          <Icon source="bank-transfer" size={24} color={theme.colors.primary} />
          <View style={styles.payoutText}>
            <Text style={[styles.payoutAmount, { color: theme.colors.onSurface }]}>
              {item.amount.toFixed(2)} EGP
            </Text>
            <Text style={[styles.payoutDate, { color: theme.colors.onSurfaceVariant }]}>
              {new Date(item.requestedAt).toLocaleDateString()}
            </Text>
          </View>
        </View>
        <StatusBadge
          status={item.status === 'completed' ? 'delivered' : item.status === 'failed' ? 'cancelled' : 'pending'}
        />
      </View>
      {item.paymentMethod && (
        <View style={styles.payoutDetails}>
          <Text style={[styles.payoutDetailLabel, { color: theme.colors.onSurfaceVariant }]}>
            Payment Method: {item.paymentMethod}
          </Text>
        </View>
      )}
      {item.transactionId && (
        <View style={styles.payoutDetails}>
          <Text style={[styles.payoutDetailLabel, { color: theme.colors.onSurfaceVariant }]}>
            Transaction ID: {item.transactionId}
          </Text>
        </View>
      )}
      {item.completedAt && (
        <Text style={[styles.payoutCompleted, { color: theme.colors.onSurfaceVariant }]}>
          Completed: {new Date(item.completedAt).toLocaleDateString()}
        </Text>
      )}
    </Card>
  );

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon source="arrow-left" size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: theme.colors.onSurface }]}>
            Payout History
          </Text>
          <View style={{ width: 24 }} />
        </View>
        <FlatList
          data={payouts}
          renderItem={renderPayout}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
        />
      </ScrollContainer>
    </Screen>
  );
});

