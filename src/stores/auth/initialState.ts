import { TAuthState } from "./types";

const initialState: TAuthState = {
  isRequestLoading: false,
  loading: true,
  userData: null,
  isLogoutManually: false,
  signedInUserData: null,
  signedUpUserData: null,
  rolesData: [],
  validateOnboardUserInvitationLinkData: null,
  mfaTotpData: null,
  mfaPreferenceData: null,
  verifyMFAModalShow: false,
  rememberMe: true,
  isMFAEnabled: false,
  showUpdatePasswordSuccessModal: false,
  errorMsg: "",
};

export default initialState;
