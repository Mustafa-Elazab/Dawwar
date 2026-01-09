import { Dialog, Portal, Button, Text } from 'react-native-paper';
import { TranslationNamespaces } from '@modules/localization';
import { useAppDispatch, useAppSelector, DialogsStore } from '@modules/store';
import { removeUserDataLogout } from '@modules/utils';
import * as React from 'react';
import { useTranslation } from 'react-i18next';

export default React.memo(() => {
  const { t: translate } = useTranslation(TranslationNamespaces.COMMON);

  // #region Redux
  const dispatch = useAppDispatch();

  const { errorDialogTitle, errorDialogMessage } = useAppSelector(
    state => state.dialogs,
  );
  // #endregion

  const onDismiss = () => {
    // Check if session expired then:
    // - Remove user.
    // - Remove notifications count.
    // - Navigate to login screen.
    if (errorDialogMessage === translate('sessionExpired')) {
      removeUserDataLogout();
    }

    dispatch(DialogsStore.removeErrorDialog());
  };

  return (
    <Portal>
      <Dialog
        visible={Boolean(errorDialogMessage)}
        onDismiss={onDismiss}
      >
        <Dialog.Title>{errorDialogTitle}</Dialog.Title>
        <Dialog.Content>
          <Text variant="bodyMedium">{errorDialogMessage}</Text>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={onDismiss}>{translate('ok')}</Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
});
