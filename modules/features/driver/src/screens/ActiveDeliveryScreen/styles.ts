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
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statusBadge: {
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  card: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  businessName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  customerName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  address: {
    fontSize: 14,
    marginBottom: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  actionButton: {
    flex: 1,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  infoLabel: {
    flex: 1,
    fontSize: 14,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    marginVertical: 4,
  },
  instructions: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    marginTop: 8,
  },
  instructionsText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 12,
    fontStyle: 'italic',
  },
  otpCard: {
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
  },
  otpTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  otpSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  otpInput: {
    marginBottom: 16,
  },
  otpActions: {
    flexDirection: 'row',
    gap: 12,
  },
  otpButton: {
    flex: 1,
  },
  nextActionButton: {
    marginTop: 8,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 32,
  },
});


