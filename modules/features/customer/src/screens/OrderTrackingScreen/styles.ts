import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  etaCard: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
  },
  etaContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  etaText: {
    marginLeft: 12,
  },
  etaLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  etaValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  timelineCard: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
  },
  timelineTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  timeline: {
    paddingLeft: 8,
  },
  timelineStep: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  timelineLineContainer: {
    alignItems: 'center',
    marginRight: 12,
  },
  timelineLine: {
    width: 2,
    height: 40,
    marginBottom: 4,
  },
  timelineIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineContent: {
    flex: 1,
    paddingTop: 4,
  },
  timelineLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  timelineTime: {
    fontSize: 12,
  },
  infoCard: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  infoContent: {
    flex: 1,
    marginLeft: 12,
  },
  infoLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  infoSubValue: {
    fontSize: 14,
    marginTop: 2,
  },
  mapCard: {
    height: 200,
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    marginTop: 8,
    fontSize: 14,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 32,
  },
});


