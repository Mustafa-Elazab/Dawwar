import * as Keychain from 'react-native-keychain';

const TOKEN_SERVICE = 'DawwarAuthTokens';
const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';

const getLogMessage = (message: string) =>
  `## TokenStorage:: ${message}`;

export const getAccessToken = async (): Promise<string | null> => {
  try {
    console.info(getLogMessage('getAccessToken'));
    const credentials = await Keychain.getGenericPassword({
      service: TOKEN_SERVICE,
    });

    if (credentials && credentials.username === ACCESS_TOKEN_KEY) {
      console.info(getLogMessage('accessToken found'));
      return credentials.password;
    }

    console.info(getLogMessage('accessToken not found'));
    return null;
  } catch (error) {
    console.error(getLogMessage('Error getting access token'), error);
    return null;
  }
};

export const getRefreshToken = async (): Promise<string | null> => {
  try {
    console.info(getLogMessage('getRefreshToken'));
    const refreshToken = await Keychain.getInternetCredentials(
      `${TOKEN_SERVICE}_refresh`,
    );
    if (refreshToken && refreshToken.password) {
      console.info(getLogMessage('refreshToken found'));
      return refreshToken.password;
    }

    console.info(getLogMessage('refreshToken not found'));
    return null;
  } catch (error) {
    console.error(getLogMessage('Error getting refresh token'), error);
    return null;
  }
};

export const setTokens = async (
  accessToken: string,
  refreshToken: string,
): Promise<boolean> => {
  try {
    console.info(getLogMessage('setTokens'));
    // Store access token
    await Keychain.setGenericPassword(ACCESS_TOKEN_KEY, accessToken, {
      service: TOKEN_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });

    // Store refresh token
    await Keychain.setInternetCredentials(
      `${TOKEN_SERVICE}_refresh`,
      REFRESH_TOKEN_KEY,
      refreshToken,
    );

    console.info(getLogMessage('tokens stored successfully'));
    return true;
  } catch (error) {
    console.error(getLogMessage('Error setting tokens'), error);
    return false;
  }
};

export const removeTokens = async (): Promise<boolean> => {
  try {
    console.info(getLogMessage('removeTokens'));
    await Keychain.resetGenericPassword({ service: TOKEN_SERVICE });
    await Keychain.resetInternetCredentials(`${TOKEN_SERVICE}_refresh`);
    console.info(getLogMessage('tokens removed successfully'));
    return true;
  } catch (error) {
    console.error(getLogMessage('Error removing tokens'), error);
    return false;
  }
};

