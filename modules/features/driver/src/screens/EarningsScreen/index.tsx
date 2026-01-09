import { Screen, ScrollContainer, Button, StatsCard } from '@modules/components';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, FlatList } from 'react-native';
import { Icon, Card, Chip } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '@modules/store';
import { useNavigation } from '@react-navigation/native';
import type { DriverTabsScreenProps, DriverStackScreenProps } from '../../navigation';
import { useRequestPayoutApi } from '../../api';
import { Toast } from 'toastify-react-native';
import styles from './styles';

type EarningsPeriod = 'today' | 'week' | 'month';

export default React.memo(() => {
  const theme = useAppTheme();
  const navigation = useNavigation<DriverTabsScreenProps<'earnings'>['navigation']>();
  const stackNavigation = navigation.getParent<DriverStackScreenProps<'payoutHistory'>['navigation']>();
  const dispatch = useAppDispatch();
  const driver = useAppSelector(state => state.driver);
  const [selectedPeriod, setSelectedPeriod] = React.useState<EarningsPeriod>('today');

  const requestPayoutMutation = useRequestPayoutApi({
    onSuccess: () => {
      Toast.show({
        type: 'success',
        text1: 'Payout Requested',
        text2: 'Your payout request has been submitted successfully',
      });
    },
    onError: error => {
      Toast.show({
        type: 'error',
        text1: 'Payout Failed',
        text2: error?.errorMessage || 'Failed to request payout. Please try again.',
      });
    },
  });

  const handleRequestPayout = () => {
    if (driver.availableBalance <= 0) {
      Toast.show({
        type: 'error',
        text1: 'Insufficient Balance',
        text2: 'You need to have available balance to request a payout',
      });
      return;
    }

    requestPayoutMutation.mutate({
      body: {
        amount: driver.availableBalance,
      },
    });
  };

  const getEarningsForPeriod = () => {
    switch (selectedPeriod) {
      case 'today':
        return driver.todayEarnings;
      case 'week':
        return driver.weeklyEarnings;
      case 'month':
        return driver.monthlyEarnings;
      default:
        return 0;
    }
  };

  // Mock earnings breakdown by order
  const earningsBreakdown = React.useMemo(() => {
    return Array.from({ length: 10 }).map((_, index) => ({
      id: `order-${index}`,
      orderId: `ORD${String(index + 1).padStart(6, '0')}`,
      date: new Date(Date.now() - index * 24 * 60 * 60 * 1000).toLocaleDateString(),
      amount: 25 + Math.random() * 50,
    }));
  }, []);

  return (
    <Screen>
      <ScrollContainer style={styles.container}>
        {/* Available Balance */}
        <Card style={[styles.balanceCard, { backgroundColor: theme.colors.primaryContainer }]}>
          <View style={styles.balanceContent}>
            <Text style={[styles.balanceLabel, { color: theme.colors.onPrimaryContainer }]}>
              Available Balance
            </Text>
            <Text style={[styles.balanceValue, { color: theme.colors.onPrimaryContainer }]}>
              {driver.availableBalance.toFixed(2)} EGP
            </Text>
            <Button
              mode="contained"
              onPress={handleRequestPayout}
              style={styles.payoutButton}
              loading={requestPayoutMutation.isPending}
              disabled={driver.availableBalance <= 0 || requestPayoutMutation.isPending}
              icon="bank-transfer"
            >
              Request Payout
            </Button>
          </View>
        </Card>

        {/* Period Selector */}
        <View style={styles.periodSelector}>
          <Chip
            selected={selectedPeriod === 'today'}
            onPress={() => setSelectedPeriod('today')}
            style={styles.periodChip}
            selectedColor={theme.colors.primary}
          >
            Today
          </Chip>
          <Chip
            selected={selectedPeriod === 'week'}
            onPress={() => setSelectedPeriod('week')}
            style={styles.periodChip}
            selectedColor={theme.colors.primary}
          >
            This Week
          </Chip>
          <Chip
            selected={selectedPeriod === 'month'}
            onPress={() => setSelectedPeriod('month')}
            style={styles.periodChip}
            selectedColor={theme.colors.primary}
          >
            This Month
          </Chip>
        </View>

        {/* Earnings Display */}
        <Card style={[styles.earningsCard, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.earningsHeader}>
            <Text style={[styles.earningsLabel, { color: theme.colors.onSurfaceVariant }]}>
              {selectedPeriod === 'today'
                ? "Today's Earnings"
                : selectedPeriod === 'week'
                ? 'This Week'
                : 'This Month'}
            </Text>
            <Text style={[styles.earningsValue, { color: theme.colors.primary }]}>
              {getEarningsForPeriod().toFixed(2)} EGP
            </Text>
          </View>
        </Card>

        {/* Stats Summary */}
        <View style={styles.statsContainer}>
          <StatsCard
            title="Total Earnings"
            value={`${driver.totalEarnings.toFixed(2)} EGP`}
            icon="cash-multiple"
            style={styles.statCard}
          />
          <StatsCard
            title="Total Deliveries"
            value={driver.totalDeliveries.toString()}
            icon="package-variant"
            style={styles.statCard}
          />
        </View>

        {/* Earnings Breakdown */}
        <View style={styles.breakdownSection}>
          <View style={styles.breakdownHeader}>
            <Text style={[styles.breakdownTitle, { color: theme.colors.onSurface }]}>
              Earnings Breakdown
            </Text>
            <TouchableOpacity onPress={() => stackNavigation?.navigate('payoutHistory')}>
              <Text style={[styles.viewAllText, { color: theme.colors.primary }]}>
                View History
              </Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={earningsBreakdown}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <Card style={[styles.earningItem, { backgroundColor: theme.colors.surface }]}>
                <View style={styles.earningItemContent}>
                  <View style={styles.earningItemInfo}>
                    <Icon source="package-variant" size={20} color={theme.colors.primary} />
                    <View style={styles.earningItemText}>
                      <Text style={[styles.earningItemOrder, { color: theme.colors.onSurface }]}>
                        Order #{item.orderId}
                      </Text>
                      <Text style={[styles.earningItemDate, { color: theme.colors.onSurfaceVariant }]}>
                        {item.date}
                      </Text>
                    </View>
                  </View>
                  <Text style={[styles.earningItemAmount, { color: theme.colors.primary }]}>
                    {item.amount.toFixed(2)} EGP
                  </Text>
                </View>
              </Card>
            )}
            scrollEnabled={false}
            contentContainerStyle={styles.breakdownList}
          />
        </View>
      </ScrollContainer>
    </Screen>
  );
});


