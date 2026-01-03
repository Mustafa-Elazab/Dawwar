import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
    padding: 16,
  },
  header: {
    marginBottom: 32,
    marginTop: 16,
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.7,
  },
  verifyButton: {
    marginTop: 24,
  },
  loadingIndicator: {
    marginTop: 24,
  },
  resendContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  resendText: {
    marginBottom: 8,
    textAlign: 'center',
    opacity: 0.7,
  },
  resendButton: {
    marginTop: 4,
  },
  cooldownText: {
    marginTop: 8,
    opacity: 0.5,
  },
});

