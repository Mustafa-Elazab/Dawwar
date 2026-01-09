import * as React from 'react';
import { getAccessToken, getRefreshToken, setUserType } from '@modules/features-auth';
import { useGetUserDetailsApi, UserLocalStorage } from '@modules/features-profile';
import { useAppDispatch } from '@modules/store';
import { setTokens } from '@modules/features-auth';
import { saveUserData } from '@modules/utils';

export const useSplashUserLoader = (isBootSplashLogoLoaded: boolean) => {
  // #region Logger
  const getLogMessage = (message: string) =>
    `## SplashScreen::useSplashUserLoader:: ${message}`;
  // #endregion

  // #region Redux
  const dispatch = useAppDispatch();
  // #endregion

  // #region State
  const [shouldStartUserLoading, setShouldStartUserLoading] =
    React.useState<boolean>(false);

  const [isUserLoaded, setUserLoaded] = React.useState<boolean>(false);
  // #endregion

  // #region API
  const {
    data: apiUser,
    isError: isErrorApi,
    isSuccess: isSuccessApi,
  } = useGetUserDetailsApi({ enabled: shouldStartUserLoading });
  // #endregion

  const getSavedUserToken = React.useCallback(async () => {
    console.info(getLogMessage('getSavedUserToken'));
    try {
      const accessToken = await getAccessToken();
      const refreshToken = await getRefreshToken();
      
      console.info(getLogMessage('accessToken'), accessToken ? 'found' : 'not found');
      console.info(getLogMessage('refreshToken'), refreshToken ? 'found' : 'not found');

      if (accessToken && refreshToken) {
        // Restore auth state from stored tokens
        dispatch(setTokens({ accessToken, refreshToken }));
        
        // Restore user data from localStorage (including userType)
        const storedUser = UserLocalStorage.getUser();
        if (storedUser?.userType) {
          console.info(getLogMessage('Restoring userType from stored user'), storedUser.userType);
          dispatch(setUserType(storedUser.userType));
          // Also restore user to Redux store
          const { UserStore } = await import('@modules/features-profile');
          dispatch(UserStore.setUser(storedUser));
        }
        
        setShouldStartUserLoading(true);
      } else {
        setUserLoaded(true);
      }
    } catch (error) {
      console.error(getLogMessage('Error getting tokens'), error);
      setUserLoaded(true);
    }
  }, [dispatch]);

  const saveApiUserData = React.useCallback(() => {
    if (apiUser) {
      saveUserData(apiUser);
      // Restore userType from API user data
      if (apiUser.userType) {
        console.info(getLogMessage('Restoring userType from API user'), apiUser.userType);
        dispatch(setUserType(apiUser.userType));
      }
    }

    setUserLoaded(true);
  }, [apiUser, dispatch]);

  // #region Setup
  React.useEffect(() => {
    if (isBootSplashLogoLoaded) {
      getSavedUserToken();
    }
  }, [isBootSplashLogoLoaded, getSavedUserToken]);

  React.useEffect(() => {
    if (isSuccessApi) {
      saveApiUserData();
    }

    if (isErrorApi) {
      setUserLoaded(true);
    }
  }, [isSuccessApi, isErrorApi, saveApiUserData]);
  // #endregion

  return isUserLoaded;
};
