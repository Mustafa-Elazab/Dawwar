import { authReducer } from '@modules/features-auth';
import { UserStore } from '@modules/features-profile';
import { configureStore } from '@reduxjs/toolkit';
import { default as Config } from 'react-native-config';
import { default as logger } from 'redux-logger';
import * as DialogsStore from './dialogs';
import * as NetworkStateStore from './networkState';
import { cartReducer, orderReducer, favoritesReducer, addressesReducer } from '@modules/features-customer';
import { driverReducer } from '@modules/features-driver';
import { businessReducer } from '@modules/features-business';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: UserStore.default,
    cart: cartReducer,
    order: orderReducer,
    favorites: favoritesReducer,
    addresses: addressesReducer,
    driver: driverReducer,
    business: businessReducer,
    dialogs: DialogsStore.default,
    networkState: NetworkStateStore.default,
  },
  middleware: getDefaultMiddleware =>
    Config.ENABLE_LOCAL_LOG === 'true'
      ? getDefaultMiddleware().concat(
          logger as unknown as ReturnType<typeof getDefaultMiddleware>,
        )
      : getDefaultMiddleware(),
});

// Types exports.
export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

// Hooks export.
export * from './hooks';

// Reducers exports.
export { DialogsStore };
export { NetworkStateStore };
