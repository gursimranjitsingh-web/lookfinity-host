import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import initialState from "./initialState";
import { CcUser, FeTrafficSourceName } from "__generated__/graphql";
import {
  IMFAPreferenceDetails,
  ISignupData,
  TAssignedPlatforms,
  ISignupFailedRes,
  IValidateAfterSignedUpUserDetail,
  IValidateOnboardUserInvitationLinkDetail,
  TAuthState,
  TSignedInUserResponseData,
  TRolesData,
} from "./types";
import { AUTH_STATUS, COGNITO_ERROR_MESSAGES } from "utils/constants";
import { AuthTokens } from "aws-amplify/auth";

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setRequestLoading: (state) => ({
      ...state,
      isRequestLoading: true,
    }),
    setLoading: (state) => ({
      ...state,
      loading: false,
    }),
    loginSucceeded: (
      state,
      action: PayloadAction<TSignedInUserResponseData | null>,
    ) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: "",
      signedInUserData: action.payload,
    }),
    loginFailed: (state, action: PayloadAction<string>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: action.payload,
      signedInUserData: null,
    }),
    saveUserData: (state, action: PayloadAction<CcUser>) => {
      return {
        ...state,
        isRequestLoading: false,
        userData: {
          ...state.userData,
          ...action.payload,
          role: { ...action.payload.role },
        },
      };
    },
    saveAssignedPlatforms: (
      state,
      action: PayloadAction<TAssignedPlatforms[]>,
    ) => {
      const mapPlatforms = action.payload?.map((platform) => ({
        ...platform,
        type: platform.name?.toUpperCase() as FeTrafficSourceName,
      }));
      return {
        ...state,
        isRequestLoading: false,
        userData: {
          ...state.userData!,
          platforms: mapPlatforms,
        },
      };
    },
    signoutSucceeded: () => ({
      ...initialState,
      isRequestLoading: false,
      isLogoutManually: true,
    }),
    signoutFailed: (state, action: PayloadAction<string>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: action.payload,
    }),
    setManualLogout: (state, action: PayloadAction<boolean>) => ({
      ...state,
      isRequestLoading: false,
      manualLogout: action.payload,
    }),
    registerSucceeded: (state, action: PayloadAction<ISignupData>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: "",
      signedUpUserData: action.payload,
    }),
    registerFailed: (state, action: PayloadAction<ISignupFailedRes>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: action.payload?.errorMsg,
      signedUpUserData: {
        ...state.signedUpUserData,
        requestData: {
          ...state.signedUpUserData?.requestData,
          ...action.payload?.data,
        },
        responseData: null,
      },
    }),
    getRolesSucceeded: (state, action: PayloadAction<TRolesData[]>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: "",
      rolesData: action.payload,
    }),
    getRolesFailed: (state, action: PayloadAction<string>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: action.payload,
      rolesData: [],
    }),
    verifyInvitationLinkTokenSucceeded: (
      state,
      action: PayloadAction<IValidateOnboardUserInvitationLinkDetail>,
    ) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: "",
      validateOnboardUserInvitationLinkData: action.payload,
    }),
    verifyInvitationLinkTokenFailed: (
      state,
      action: PayloadAction<string>,
    ) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: action.payload,
      validateOnboardUserInvitationLinkData: null,
    }),
    validateAfterRegisterSucceeded: (
      state,
      action: PayloadAction<IValidateAfterSignedUpUserDetail>,
    ) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: "",
      validateAfterSignedUpData: action.payload,
    }),
    validateAfterRegisterFailed: (state, action: PayloadAction<string>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: action.payload,
      validateAfterSignedUpData: null,
    }),
    setError: (state, action: PayloadAction<string>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: action.payload,
    }),
    fetchAuthTokenSucceeded: (
      state,
      action: PayloadAction<AuthTokens | null>,
    ) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: "",
      successMsg: AUTH_STATUS.SUCCESS,
      signedInUserData: {
        ...state.signedInUserData,
        tokens: {
          ...state.signedInUserData?.tokens,
          accessToken: action?.payload?.accessToken?.toString()!,
          idToken: action?.payload?.idToken?.toString()!,
        },
        expTime: action?.payload?.accessToken?.payload?.exp,
      },
      status: AUTH_STATUS.SUCCESS,
    }),
    fetchAuthTokenFailed: (state, action: PayloadAction<string>) => {
      if (action.payload === COGNITO_ERROR_MESSAGES.REFRESH_TOKEN_EXPIRED) {
        return {
          ...state,
          isRequestLoading: false,
          errorMsg: action.payload,
          signedInUserData: null,
        };
      }
      return {
        ...state,
        isRequestLoading: false,
        errorMsg: action.payload,
      };
    },
    setupMFATOTPSucceeded: (state, action: PayloadAction<string>) => {
      const uri: string = action.payload || "";

      // Extract the email address from the URI
      const emailRegex = /otpauth:\/\/totp\/lookfinity:"([^"]+)"/;
      const emailMatch = uri.match(emailRegex);
      const email = emailMatch ? emailMatch[1] : "";

      // Remove quotes from the email address
      const refactoredURI = uri.replace(`:"${email}"`, `:${email}`);

      return {
        ...state,
        isRequestLoading: false,
        errorMsg: "",
        mfaTotpData: refactoredURI,
      };
    },
    setupMFATOTPFailed: (state, action: PayloadAction<string>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: action.payload,
      mfaTotpData: null,
    }),
    MFAPreferenceSucceeded: (state, action: PayloadAction<any>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: "",
      mfaPreferenceData: action.payload,
    }),
    MFAPreferenceFailed: (state, action: PayloadAction<string>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: action.payload,
      mfaPreferenceData: null,
    }),
    MFAPreferenceFetchSucceeded: (
      state,
      action: PayloadAction<IMFAPreferenceDetails>,
    ) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: "",
      mfaPreferenceData: action.payload,
    }),
    MFAPreferenceFetchFailed: (state, action: PayloadAction<string>) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: action.payload,
      mfaPreferenceData: null,
    }),
    resetMfaState: (state: TAuthState) => ({
      ...state,
      isRequestLoading: false,
      errorMsg: "",
      mfaTotpData: null,
      mfaPreferenceData: null,
    }),
    showVerifyMFAModal: (
      state: TAuthState,
      action: PayloadAction<{ rememberMe: boolean }>,
    ) => ({
      ...state,
      isRequestLoading: false,
      verifyMFAModalShow: !state.verifyMFAModalShow,
      rememberMe: action.payload?.rememberMe,
    }),
    enableMFA: (state: TAuthState) => ({
      ...state,
      isRequestLoading: false,
      isMFAEnabled: true,
    }),
    disableMFA: (state: TAuthState) => ({
      ...state,
      isRequestLoading: false,
      isMFAEnabled: false,
    }),
    resetErrorState: (state: TAuthState) => ({
      ...state,
      errorMsg: "",
      isRequestLoading: false,
    }),
    updatePasswordShowSuccessModal: (state: TAuthState) => ({
      ...state,
      isRequestLoading: false,
      showUpdatePasswordSuccessModal: true,
    }),
    updatePasswordHideSuccessModal: (state: TAuthState) => ({
      ...state,
      isRequestLoading: false,
      showUpdatePasswordSuccessModal: false,
    }),
    resetState: () => ({
      ...initialState,
      loading: false,
      isRequestLoading: false,
    }),
  },
});

export const {
  setRequestLoading,
  setLoading,
  loginSucceeded,
  loginFailed,
  saveUserData,
  saveAssignedPlatforms,
  signoutSucceeded,
  signoutFailed,
  setManualLogout,
  registerSucceeded,
  registerFailed,
  getRolesSucceeded,
  getRolesFailed,
  verifyInvitationLinkTokenSucceeded,
  MFAPreferenceSucceeded,
  MFAPreferenceFailed,
  MFAPreferenceFetchSucceeded,
  MFAPreferenceFetchFailed,
  enableMFA,
  disableMFA,
  fetchAuthTokenSucceeded,
  fetchAuthTokenFailed,
  setError,
  resetErrorState,
  resetMfaState,
  setupMFATOTPFailed,
  setupMFATOTPSucceeded,
  showVerifyMFAModal,
  updatePasswordHideSuccessModal,
  updatePasswordShowSuccessModal,
  validateAfterRegisterFailed,
  validateAfterRegisterSucceeded,
  verifyInvitationLinkTokenFailed,
  resetState,
} = authSlice.actions;
export default authSlice.reducer;
