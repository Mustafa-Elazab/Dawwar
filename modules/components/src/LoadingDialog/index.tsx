import { Dialog, ActivityIndicator, Portal } from 'react-native-paper';
import { useAppSelector } from '@modules/store';
import * as React from 'react';

export default React.memo(() => {
  // #region Redux
  const { showLoadingDialog } = useAppSelector(state => state.dialogs);
  // #endregion

  return (
    <Portal>
      <Dialog visible={showLoadingDialog} dismissable={false}>
        <Dialog.Content>
          <ActivityIndicator size="large" />
        </Dialog.Content>
      </Dialog>
    </Portal>
  );
});
