import { AuthTokens, AuthUser, SignInOutput } from "aws-amplify/auth";
import { CcMeQuery, FeTrafficSourceName } from "__generated__/graphql";

type CcUser = NonNullable<CcMeQuery["ccMe"]>;

export enum SIGNIN_CONFIRM_TYPE {
  CONFIRM_SIGN_IN_WITH_TOTP_CODE = "CONFIRM_SIGN_IN_WITH_TOTP_CODE",
  CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED = "CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED",
}

export type TUserLoginRequest = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type TRolesData = {
  custom: boolean;
  description: string;
  id: number;
  name: string;
};

export interface ICustomAuthTokens
  extends Omit<AuthTokens, "idToken" | "accessToken"> {
  idToken?: string;
  accessToken: string;
}

export type TSignedInUserResponseData = {
  signInStepsData?: SignInOutput;
  tokens?: ICustomAuthTokens;
  user?: AuthUser;
  rememberMe?: boolean;
  expTime?: number;
};

export type ISignupRequestData = {
  fullName: string;
  email: string;
  password: string;
  phoneNumber: string;
  token: string;
  agencyName?: string;
  usersEmail?: string[];
  assignRole?: string;
  agencyDescription?: string;
};

export interface ISignupRoleResponseData {
  id: number;
  createdAt: string;
  updatedAt: string;
  name: string;
  description: string;
  serviceAlias: string;
  displayName: string;
  internal: boolean;
  version: string;
  custom: boolean;
  isDeleted: boolean;
}

export interface ISignupAgencyResponseData {
  id: number;
  createdAt: string;
  updatedAt: string;
  name: string;
  status: string;
  email: string;
  ownerName: string | null;
  alias: string;
  description: string | null;
  displayImage: string | null;
  isDeleted: boolean;
}
export interface ISignupFrontResponseData {
  id: number;
  createdAt: string;
  updatedAt: string;
  name: string;
  description: string | null;
  displayImage: string | null;
  isDeleted: boolean;
  isDefault: boolean;
}

export interface ISignupTeamResponseData {
  id: number;
  createdAt: string;
  updatedAt: string;
  name: string;
  description: string | null;
  displayImage: string | null;
  internal_external: string;
  isDeleted: boolean;
  isDefault: boolean;
}

export interface ISignupResponseData {
  id: number;
  createdAt: string;
  updatedAt: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  alias: string;
  status: string;
  profilePic: string | null;
  agencyName: null;
  isDefault: boolean;
  internal_external: string;
  isDeleted: boolean;
  role: ISignupRoleResponseData;
  agency: ISignupAgencyResponseData;
  front: ISignupFrontResponseData;
  team: ISignupTeamResponseData;
}

export interface ISignupRestAPIResponse {
  data: ISignupRestResponse;
}
export interface ISignupRestResponse {
  message: string;
  data: ISignupResponseData;
}

export interface ISignupData {
  requestData: ISignupRequestData | null;
  responseData: ISignupResponseData | null;
}

export interface ISignupFailedRes {
  errorMsg: string;
  data: ISignupRequestData;
}

export interface IValidateOnboardUserInvitationLinkDetailData {
  agencyName: string;
  email: string;
  role: string;
}

export interface IValidateOnboardUserInvitationLinkDetail {
  message: string;
  data: IValidateOnboardUserInvitationLinkDetailData;
  token?: string;
}
export interface IValidateAfterSignedUpUserDetail {
  id: number;
  name: string;
  email: string;
}

export interface IMFAPreferenceDetails {
  enabled?: string[] | undefined;
  preferred?: string[] | string | undefined;
}

type TAssignedPlatforms = {
  id?: string;
  name?: FeTrafficSourceName;
  type?: FeTrafficSourceName;
};

type TUserData = CcUser & {
  platforms?: TAssignedPlatforms[];
  userPermissions?: Array<string>;
};

type TAuthState = {
  isRequestLoading: boolean;
  loading: boolean;
  userData: TUserData | null;
  isLogoutManually: boolean;
  signedInUserData: TSignedInUserResponseData | null;
  signedUpUserData: ISignupData | null;
  rolesData: TRolesData[] | [];
  validateOnboardUserInvitationLinkData: IValidateOnboardUserInvitationLinkDetail | null;
  mfaTotpData: string | null;
  mfaPreferenceData: IMFAPreferenceDetails | null;
  verifyMFAModalShow: boolean;
  rememberMe: boolean;
  isMFAEnabled: boolean;
  showUpdatePasswordSuccessModal: boolean;
  errorMsg: string;
};

export type { TAuthState, TUserData, TAssignedPlatforms };
