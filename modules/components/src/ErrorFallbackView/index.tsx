import { Text, Button } from 'react-native-paper';
import { translate } from '@modules/localization';
import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { StyleSheet } from 'react-native';
import { hide as rnBootSplashHide } from 'react-native-bootsplash';
import RNRestart from 'react-native-restart';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Screen } from '@modules/components';
import styles from './styles';

export default React.memo(() => {
  const theme = useAppTheme();

  React.useEffect(() => {
    rnBootSplashHide();
  }, []);

  return (
    <SafeAreaProvider>
      <Screen style={styles.container}>
        <Text
          variant="headlineSmall"
          style={StyleSheet.flatten([
            { color: theme.colors.onBackground },
            styles.text,
            styles.title,
          ])}
        >
          {translate('errorFallbackTitle')}
        </Text>
        <Text
          style={StyleSheet.flatten([
            { color: theme.colors.onBackground },
            styles.text,
            styles.message,
          ])}
        >
          {translate('errorFallbackMessage')}
        </Text>
        <Button
          mode="contained"
          onPress={() => RNRestart.Restart()}
          buttonColor={theme.colors.primary}
          textColor={theme.colors.onPrimary}
          style={StyleSheet.compose(styles.btn)}
          labelStyle={styles.btnTxt}
        >
          {translate('restartApp')}
        </Button>
      </Screen>
    </SafeAreaProvider>
  );
});
