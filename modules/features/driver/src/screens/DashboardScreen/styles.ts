import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  statusCard: {
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statusText: {
    marginLeft: 12,
    flex: 1,
  },
  statusLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statusSubtext: {
    fontSize: 14,
  },
  earningsCard: {
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
  },
  earningsContent: {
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
  activeDeliveryCard: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
  },
  activeDeliveryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  activeDeliveryInfo: {
    flex: 1,
    marginLeft: 12,
  },
  activeDeliveryLabel: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  activeDeliveryOrder: {
    fontSize: 14,
  },
  activeDeliveryDetails: {
    gap: 8,
  },
  activeDeliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  activeDeliveryText: {
    fontSize: 14,
    flex: 1,
  },
  activeDeliveryFee: {
    fontSize: 16,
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
  ordersSection: {
    marginBottom: 16,
  },
  ordersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  ordersTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  ordersCount: {
    fontSize: 14,
  },
  ordersList: {
    gap: 12,
  },
});


