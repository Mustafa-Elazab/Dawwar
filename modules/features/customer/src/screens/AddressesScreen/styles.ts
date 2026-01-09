import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
  addressCard: {
    padding: 16,
  },
  addressHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  addressContent: {
    flex: 1,
    marginLeft: 8,
  },
  addressLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  addressLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  defaultBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  defaultText: {
    fontSize: 10,
    fontWeight: '600',
  },
  addressText: {
    fontSize: 14,
    marginBottom: 4,
  },
  addressDetail: {
    fontSize: 12,
    marginBottom: 4,
  },
  addressNotes: {
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 4,
  },
  addressActions: {
    flexDirection: 'row',
    gap: 8,
    marginLeft: 8,
  },
  actionButton: {
    padding: 4,
  },
  addButton: {
    marginTop: 8,
    marginBottom: 16,
  },
});


