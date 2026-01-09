import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  balanceCard: {
    padding: 24,
    marginBottom: 16,
    borderRadius: 12,
  },
  balanceContent: {
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  balanceValue: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  payoutButton: {
    minWidth: 200,
  },
  periodSelector: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  periodChip: {
    flex: 1,
  },
  earningsCard: {
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
  },
  earningsHeader: {
    alignItems: 'center',
  },
  earningsLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  earningsValue: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
  },
  breakdownSection: {
    marginBottom: 16,
  },
  breakdownHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  breakdownTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '500',
  },
  breakdownList: {
    gap: 8,
  },
  earningItem: {
    padding: 16,
    borderRadius: 12,
  },
  earningItemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  earningItemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  earningItemText: {
    marginLeft: 12,
    flex: 1,
  },
  earningItemOrder: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  earningItemDate: {
    fontSize: 12,
  },
  earningItemAmount: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});


