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
  otpContainer: {
    marginVertical: 24,
  },
  otpInputsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderWidth: 2,
    borderRadius: 8,
    fontSize: 24,
    fontWeight: '600',
  },
});

