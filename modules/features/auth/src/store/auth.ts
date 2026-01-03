import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, UserType } from './auth.types';

const initialState: AuthState = {
  isAuthenticated: false,
  userType: undefined,
  accessToken: undefined,
  refreshToken: undefined,
  phoneNumber: undefined,
  isOtpVerified: false,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setPhoneNumber(state, action: PayloadAction<string>) {
      state.phoneNumber = action.payload;
    },
    setOtpVerified(state, action: PayloadAction<boolean>) {
      state.isOtpVerified = action.payload;
    },
    setUserType(state, action: PayloadAction<UserType>) {
      state.userType = action.payload;
    },
    setTokens(
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string }>,
    ) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = true;
    },
    setAccessToken(state, action: PayloadAction<string>) {
      state.accessToken = action.payload;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.userType = undefined;
      state.accessToken = undefined;
      state.refreshToken = undefined;
      state.phoneNumber = undefined;
      state.isOtpVerified = false;
    },
    resetAuthFlow(state) {
      state.phoneNumber = undefined;
      state.isOtpVerified = false;
      state.userType = undefined;
    },
  },
});

export const {
  setPhoneNumber,
  setOtpVerified,
  setUserType,
  setTokens,
  setAccessToken,
  logout,
  resetAuthFlow,
} = authSlice.actions;

export default authSlice.reducer;

