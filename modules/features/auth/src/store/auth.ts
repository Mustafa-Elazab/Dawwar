import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthState } from './auth.types';
import type { UserTypeOption } from '../screens/UserTypeScreen/types';

const initialState: AuthState = {
  phoneNumber: undefined,
  isOtpVerified: undefined,
  userType: undefined,
  accessToken: undefined,
  refreshToken: undefined,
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
    setUserType(state, action: PayloadAction<UserTypeOption>) {
      state.userType = action.payload;
    },
    setTokens(
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string }>,
    ) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
    },
    removePhoneNumber(state) {
      state.phoneNumber = undefined;
    },
    removeOtpVerified(state) {
      state.isOtpVerified = undefined;
    },
    removeUserType(state) {
      state.userType = undefined;
    },
    removeTokens(state) {
      state.accessToken = undefined;
      state.refreshToken = undefined;
    },
    resetAuth(state) {
      state.phoneNumber = undefined;
      state.isOtpVerified = undefined;
      state.userType = undefined;
      state.accessToken = undefined;
      state.refreshToken = undefined;
    },
    logout(state) {
      state.phoneNumber = undefined;
      state.isOtpVerified = undefined;
      state.userType = undefined;
      state.accessToken = undefined;
      state.refreshToken = undefined;
    },
  },
});

export const {
  setPhoneNumber,
  setOtpVerified,
  setUserType,
  setTokens,
  removePhoneNumber,
  removeOtpVerified,
  removeUserType,
  removeTokens,
  resetAuth,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
