import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
    gap: 12,
  },
  payoutCard: {
    padding: 16,
    borderRadius: 12,
  },
  payoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  payoutInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  payoutText: {
    marginLeft: 12,
    flex: 1,
  },
  payoutAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  payoutDate: {
    fontSize: 14,
  },
  payoutDetails: {
    marginTop: 8,
  },
  payoutDetailLabel: {
    fontSize: 12,
  },
  payoutCompleted: {
    fontSize: 12,
    marginTop: 8,
    fontStyle: 'italic',
  },
});


