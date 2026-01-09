import * as React from 'react';
import { default as Config } from 'react-native-config';
import { getApplicationName } from 'react-native-device-info';
import { startNetworkLogging } from 'react-native-network-logger';
import Shake from 'react-native-shake';
import Reactotron from 'reactotron-react-native';
import mmkvPlugin from 'reactotron-react-native-mmkv';
import {
  QueryClientManager,
  reactotronReactQuery,
} from 'reactotron-react-query';
import { localStorage } from '@modules/core';
import { getCurrentRouteName, push } from '@modules/navigation';
import { queryClient } from '@modules/utils';
import type { ReactotronReactNative } from 'reactotron-react-native';

const createPlugins = (queryClientManager: QueryClientManager) => {
  const pluginCreators = [reactotronReactQuery(queryClientManager)];

  if (localStorage) {
    pluginCreators.push(
      mmkvPlugin<ReactotronReactNative>({ storage: localStorage }),
    );
  }

  return pluginCreators;
};

const setupShakeListener = () =>
  Shake.addListener(() => {
    if (
      getCurrentRouteName() !== 'debugMenu' &&
      getCurrentRouteName() !== 'networkLogs'
    ) {
      push('debugMenuStack', { screen: 'debugMenu' });
    }
  });

export const useLogInitialization = () => {
  React.useEffect(() => {
    const appName = getApplicationName();
    const isLocalLogEnable = Config.ENABLE_LOCAL_LOG === 'true';
    const queryClientManager = new QueryClientManager({ queryClient });
    const pluginCreators = createPlugins(queryClientManager);

    // Configure Reactotron if local logging is enabled
    if (isLocalLogEnable) {
      let configuredReactotron = Reactotron.configure({ name: appName }).useReactNative({
        asyncStorage: false, // We're using MMKV plugin instead
      });

      // Apply all plugins
      pluginCreators.forEach(plugin => {
        configuredReactotron = configuredReactotron.use(plugin);
      });

      configuredReactotron.connect();

      // Set up disconnect handler
      Reactotron.onCustomCommand({
        command: 'disconnect',
        handler: () => {
          queryClientManager.unsubscribe();
        },
      });
    }

    // Set up Firebase logging if enabled
    if (Config.ENABLE_FIREBASE_LOG === 'true' && isLocalLogEnable) {
      const originalLog = console.log;
      const originalWarn = console.warn;
      const originalError = console.error;

      console.log = (...args: unknown[]) => {
        originalLog(...args);
        Reactotron.log?.(...args);
      };

      console.warn = (...args: unknown[]) => {
        originalWarn(...args);
        Reactotron.warn?.(...args);
      };

      console.error = (...args: unknown[]) => {
        originalError(...args);
        Reactotron.error?.(...args);
      };
    }

    if (isLocalLogEnable) {
      startNetworkLogging({ ignoredPatterns: [/^HEAD /] });
    }

    const shakeSubscription = isLocalLogEnable
      ? setupShakeListener()
      : undefined;

    return () => {
      shakeSubscription?.remove();
      if (isLocalLogEnable) {
        queryClientManager.unsubscribe();
      }
    };
  }, []);
};
