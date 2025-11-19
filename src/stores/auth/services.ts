import { defaultStorage } from 'aws-amplify/utils'
import {
  TSignedInUserResponseData,
  TUserLoginRequest,
  SIGNIN_CONFIRM_TYPE,
  ISignupRequestData,
  ISignupRestAPIResponse,
  TRolesData,
  IMFAPreferenceDetails,
} from './types'
import {
  signIn,
  type SignInOutput,
  signUp,
  signOut,
  getCurrentUser,
  fetchAuthSession,
  resetPassword,
  type ResetPasswordOutput,
  confirmResetPassword,
  type ConfirmResetPasswordInput,
  updatePassword,
  type UpdatePasswordInput,
  updateMFAPreference,
  fetchMFAPreference,
  setUpTOTP,
  verifyTOTPSetup,
  UpdateMFAPreferenceInput,
  confirmSignIn,
  ConfirmSignInOutput,
  JWT,
} from 'aws-amplify/auth'
import { AppDispatch } from '../store'
import {
  fetchAuthTokenSucceeded,
  fetchAuthTokenFailed,
  getRolesFailed,
  getRolesSucceeded,
  loginFailed,
  loginSucceeded,
  registerFailed,
  registerSucceeded,
  setError,
  setManualLogout,
  setupMFATOTPFailed,
  setupMFATOTPSucceeded,
  signoutFailed,
  signoutSucceeded,
  verifyInvitationLinkTokenFailed,
  verifyInvitationLinkTokenSucceeded,
  MFAPreferenceSucceeded,
  MFAPreferenceFailed,
  MFAPreferenceFetchSucceeded,
  MFAPreferenceFetchFailed,
  setRequestLoading,
} from './slices'
import { pushAlertMessage, TAlertEnum } from '../alert'
import axios, { AxiosError } from 'axios'
import config from 'config'
import {
  ATTEMPT_LIMIT_EXCEED_EXCEPTION,
  CODE_MISMATCH_EXCEPTION,
  CODE_MISMATCH_MSG,
  COGNITO_ERROR_MESSAGES,
  DEACTIVATED_USER_MSG,
  DISABLED_USER,
  ENABLE_SOFTWARE_TOKEN_MFA_EXCEPTION,
  FORGOT_LIMIT_EXCEED_EXCEPTION,
  INCORRECT_RESET_CODE_MSG,
  INVALID_CODE,
  INVALID_CODE_MESSAGE,
  INVALID_EMAIL_PASSWORD_MSG,
  INVALID_OLD_PASSWORD_MSG,
  INVALID_USERNAME_PASSWORD,
  LIMIT_EXCEED_EXCEPTION,
  LIMIT_EXCEED_MESSAGE,
  NOT_AUTHORIZED_EXCEPTION,
  NOT_FOUND_EXCEPTION,
  NOT_FOUND_MESSAGE,
  RESET_LIMIT_EXCEED_EXCEPTION,
  RESET_PASSWORD_CONFIRM_TYPE,
  RESET_PASSWORD_SUCCESS,
  // SESSION_EXPIRED,
  SIGNUP_CONFIRM_TYPE,
  SIGNUP_STEPS,
  TOO_MANY_ATTEMPTS,
  TOO_MANY_ATTEMPTS_MSG,
} from 'utils/constants'
import { pushMessageAlert } from 'stores/alert/services'
import { setSentryUserInfo } from 'logger'

const fetchTokensData = async (
  response: Promise<ConfirmSignInOutput> | SignInOutput | boolean,
  rememberMe: boolean,
) => {
  const user = await getCurrentUser()
  const fetchTokens = (await fetchAuthSession()).tokens
  return {
    user,
    tokens: {
      ...fetchTokens,
      accessToken: fetchTokens?.accessToken?.toString(),
      idToken: fetchTokens?.idToken?.toString(),
    },
    signInStepsData: response,
    rememberMe,
    expTime: fetchTokens?.accessToken?.payload?.exp,
  }
}

export const loginConfirmationService =
  (
    challengeResponse: string,
    rememberMe: boolean = false,
    publicPath: boolean = false,
    callback?: VoidFunction,
  ) =>
  async (
    dispatch: AppDispatch,
  ): Promise<ConfirmSignInOutput | TSignedInUserResponseData | undefined> => {
    try {
      dispatch(setRequestLoading())
      if (publicPath) {
        const response = await confirmSignIn({ challengeResponse })
        if (response.isSignedIn) {
          const tokensData = await fetchTokensData(response, rememberMe)
          dispatch(loginSucceeded(tokensData as TSignedInUserResponseData))
          if (callback) callback?.()
          return tokensData as TSignedInUserResponseData
        }
        dispatch(
          loginSucceeded({
            signInStepsData: response,
            rememberMe,
          } as TSignedInUserResponseData),
        )
        if (callback) callback?.()
        return {
          signInStepsData: response,
          rememberMe,
        }
      }
      const response = await confirmSignIn({ challengeResponse })
      dispatch(loginSucceeded(response as TSignedInUserResponseData))
      if (callback) callback?.()
      return response
    } catch (error) {
      if (error instanceof Error) {
        if (
          error.name === CODE_MISMATCH_EXCEPTION &&
          error.message === INVALID_CODE
        ) {
          dispatch(loginFailed(INVALID_CODE_MESSAGE))
          return undefined
        }
        if (
          error.name === NOT_AUTHORIZED_EXCEPTION &&
          error.message === TOO_MANY_ATTEMPTS
        ) {
          dispatch(
            pushMessageAlert({
              type: TAlertEnum.ERROR,
              message: error.message,
            }),
          )
          dispatch(loginFailed(TOO_MANY_ATTEMPTS_MSG))
          return undefined
        }
        dispatch(loginFailed(error.message))
      }
    }
  }

async function handleSignInNextSteps(
  output: SignInOutput,
  payload: string,
  dispatch: AppDispatch,
): Promise<ConfirmSignInOutput> {
  const { nextStep, isSignedIn } = output
  switch (nextStep.signInStep) {
    case SIGNIN_CONFIRM_TYPE.CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED:
      return dispatch(
        loginConfirmationService(payload),
      ) as Promise<ConfirmSignInOutput>
    case SIGNIN_CONFIRM_TYPE.CONFIRM_SIGN_IN_WITH_TOTP_CODE:
      break
    default:
      break
  }
  return { isSignedIn, nextStep }
}

const checkIfAlreadyLoggedIn = async () => {
  if (defaultStorage && Object.keys(defaultStorage?.storage || {}).length > 0)
    await defaultStorage.clear()
  return true
}

export const signin =
  (data: TUserLoginRequest) =>
  async (
    dispatch: AppDispatch,
  ): Promise<TSignedInUserResponseData | null | undefined> => {
    try {
      dispatch(setRequestLoading())
      const { email: username, password, rememberMe } = data
      await checkIfAlreadyLoggedIn()
      const response = await signIn({ username, password })
      const { isSignedIn } = response
      if (!isSignedIn) {
        const res = await handleSignInNextSteps(response, password, dispatch)
        if (res.isSignedIn) {
          const tokensData = await fetchTokensData(response, rememberMe)
          dispatch(loginSucceeded(tokensData as TSignedInUserResponseData))
          return tokensData as TSignedInUserResponseData
        }
        dispatch(
          loginSucceeded({
            signInStepsData: response,
            rememberMe,
          } as TSignedInUserResponseData),
        )
        return {
          signInStepsData: response,
          rememberMe,
        }
      }
      const tokensData = await fetchTokensData(response, rememberMe)
      dispatch(loginSucceeded(tokensData as TSignedInUserResponseData))
      return tokensData as TSignedInUserResponseData
    } catch (error) {
      if (error instanceof Error) {
        if (
          error.name === NOT_AUTHORIZED_EXCEPTION &&
          error.message === INVALID_USERNAME_PASSWORD
        ) {
          dispatch(
            pushAlertMessage({
              type: TAlertEnum.ERROR,
              message: INVALID_EMAIL_PASSWORD_MSG,
            }),
          )
          dispatch(loginFailed(INVALID_EMAIL_PASSWORD_MSG))
          return null
        }
        if (
          error.name === NOT_AUTHORIZED_EXCEPTION &&
          error.message === DISABLED_USER
        ) {
          dispatch(
            pushAlertMessage({
              type: TAlertEnum.ERROR,
              message: DEACTIVATED_USER_MSG,
            }),
          )
          dispatch(loginFailed(DEACTIVATED_USER_MSG))
          return null
        }
        dispatch(
          pushAlertMessage({
            type: TAlertEnum.ERROR,
            message: error.message,
          }),
        )
        dispatch(loginFailed(error.message))
        return null
      }
    }
  }

export const signout =
  (callback?: VoidFunction) =>
  async (dispatch: AppDispatch): Promise<void> => {
    try {
      dispatch(setRequestLoading())
      const response = await signOut()
      dispatch(signoutSucceeded(response))
      if (callback) callback?.()
      setSentryUserInfo(null)
      setTimeout(() => {
        dispatch(setManualLogout(false))
      }, 2000)
    } catch (error) {
      if (error instanceof Error) {
        dispatch(signoutFailed(error.message))
      }
    }
  }

export const signup =
  (
    requestData: ISignupRequestData,
    step: SIGNUP_STEPS,
    callback?: VoidFunction,
  ) =>
  async (dispatch: AppDispatch) => {
    try {
      dispatch(setRequestLoading())
      if (step === SIGNUP_STEPS.FINAL) {
        const { fullName, email, password } = requestData
        const responseData: ISignupRestAPIResponse = await axios.post(
          `${config.appURL}/signup`,
          requestData,
        )
        if (
          responseData?.data?.data &&
          Object.keys(responseData?.data?.data).length > 0
        ) {
          const { id, role, agency, front, team } = responseData.data.data
          const cognitoResponse = await signUp({
            username: email,
            password,
            options: {
              userAttributes: {
                email,
                name: fullName,
                'custom:dbId': id.toString() || '',
                'custom:r_id': role?.id.toString() || '',
                'custom:agency_id': agency?.id.toString() || '',
                'custom:front_id': front?.id.toString() || '',
                'custom:team_id': team?.id.toString() || '',
              },
            },
          })
          if (
            cognitoResponse?.userId &&
            cognitoResponse?.isSignUpComplete &&
            cognitoResponse?.nextStep?.signUpStep === SIGNUP_CONFIRM_TYPE.DONE
          ) {
            dispatch(
              registerSucceeded({
                requestData,
                responseData: responseData.data.data || null,
              }),
            )
            if (callback) callback?.()
            return {
              requestData,
              responseData: responseData.data.data || null,
            }
          }
        }
        dispatch(registerSucceeded({ requestData, responseData: null }))
        if (callback) callback?.()
        return { requestData, responseData: null }
      }
      dispatch(registerSucceeded({ requestData, responseData: null }))
      if (callback) callback?.()
      return { requestData, responseData: null }
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.data?.message) {
          dispatch(
            pushAlertMessage({
              type: TAlertEnum.ERROR,
              message: error.response?.data?.message,
            }),
          )
          dispatch(
            registerFailed({
              errorMsg: error.response?.data?.message,
              data: requestData,
            }),
          )
        }
      } else if (error instanceof Error) {
        dispatch(
          pushAlertMessage({
            type: TAlertEnum.ERROR,
            message: error.message,
          }),
        )
        dispatch(
          registerFailed({
            errorMsg: error.message,
            data: requestData,
          }),
        )
      }
    }
  }

export const userSignup =
  (requestData: ISignupRequestData, callback?: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    try {
      dispatch(setRequestLoading())
      const { fullName, email, password } = requestData
      const responseData: ISignupRestAPIResponse['data'] = await axios.post(
        `${config.appURL}/member-signup`,
        requestData,
      )
      if (responseData?.data && Object.keys(responseData?.data).length > 0) {
        const { id, role, agency, front, team } = responseData.data
        const cognitoResponse = await signUp({
          username: email,
          password,
          options: {
            userAttributes: {
              email,
              name: fullName,
              'custom:dbId': id.toString() || '',
              'custom:r_id': role?.id.toString() || '',
              'custom:agency_id': agency?.id.toString() || '',
              'custom:front_id': front?.id.toString() || '',
              'custom:team_id': team?.id.toString() || '',
            },
          },
        })
        if (
          cognitoResponse?.userId &&
          cognitoResponse?.isSignUpComplete &&
          cognitoResponse?.nextStep?.signUpStep === SIGNUP_CONFIRM_TYPE.DONE
        ) {
          dispatch(
            registerSucceeded({
              requestData,
              responseData: responseData.data || null,
            }),
          )
          if (callback) callback?.()
          return { requestData, responseData: responseData.data || null }
        }
      }
      dispatch(registerSucceeded({ requestData, responseData: null }))
      if (callback) callback?.()
      return { requestData, responseData: null }
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.data?.message) {
          dispatch(
            pushAlertMessage({
              type: TAlertEnum.ERROR,
              message: error.response?.data?.message,
            }),
          )
          dispatch(
            registerFailed({
              errorMsg: error.response?.data?.message,
              data: requestData,
            }),
          )
        }
      } else if (error instanceof Error) {
        dispatch(
          pushAlertMessage({
            type: TAlertEnum.ERROR,
            message: error.message,
          }),
        )
        dispatch(
          registerFailed({
            errorMsg: error.message,
            data: requestData,
          }),
        )
      }
    }
  }

export const fetchSignupUserRoles = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setRequestLoading())
    const restResponse = await axios.get(`${config.appURL}/roles`)
    dispatch(getRolesSucceeded(restResponse?.data as TRolesData[]))
    return restResponse.data
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response?.data?.message) {
        dispatch(
          pushMessageAlert({
            type: TAlertEnum.ERROR,
            message: error.response?.data?.message,
          }),
        )
        dispatch(getRolesFailed(`${error.response?.data?.message}`))
      }
    } else if (error instanceof Error) {
      dispatch(
        pushMessageAlert({
          type: TAlertEnum.ERROR,
          message: error.message,
        }),
      )
      dispatch(getRolesFailed(`${error.message}`))
    }
  }
}

export const verifyInvitationLinkToken =
  (token: string) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setRequestLoading())
      const response = await axios.post(`${config.appURL}/verifyToken`, {
        token,
      })
      dispatch(
        verifyInvitationLinkTokenSucceeded({
          message: response.data?.message,
          data: response.data?.data,
          token,
        }),
      )
      return response.data
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.data?.message) {
          dispatch(
            pushMessageAlert({
              type: TAlertEnum.ERROR,
              message: error.response?.data?.message,
            }),
          )
          dispatch(
            verifyInvitationLinkTokenFailed(error.response?.data?.message),
          )
        }
      } else if (error instanceof Error) {
        dispatch(
          pushMessageAlert({
            type: TAlertEnum.ERROR,
            message: error.message,
          }),
        )
        dispatch(verifyInvitationLinkTokenFailed(`${error.message}`))
      }
    }
  }

export const requestInvitationLink =
  (token: string, callback?: VoidFunction) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setRequestLoading())
      const response = await axios.post(`${config.appURL}/request-link`, {
        token,
      })
      if (callback) callback?.()
      return response.data
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.data?.message) {
          dispatch(
            pushMessageAlert({
              type: TAlertEnum.ERROR,
              message: error.response?.data?.message,
            }),
          )
          dispatch(setError(error.response?.data?.message))
        }
      } else if (error instanceof Error) {
        dispatch(
          pushMessageAlert({
            type: TAlertEnum.ERROR,
            message: error.message,
          }),
        )
        dispatch(setError(error.message))
      }
    }
  }
export interface ReturnedTokens {
  accessToken: string | null
  idToken: string | null
}
/**
 * Fetches a Cognito session—auto-refreshing under the hood.
 * - Dispatches your Redux actions with the raw JWT objects.
 * - Returns simple strings (or null) for downstream use.
 */
export const fetchSession =
  (isForced: boolean = false) =>
  async (dispatch: AppDispatch): Promise<ReturnedTokens> => {
    dispatch(setRequestLoading())

    try {
      // This will auto-refresh expired tokens if the 15-day refresh token is still valid
      const session = isForced
        ? await fetchAuthSession({ forceRefresh: true })
        : await fetchAuthSession()

      const tokens = (session as any).tokens ?? {}
      const rawAccess = tokens.accessToken as JWT | undefined
      const rawId = tokens.idToken as JWT | undefined

      if (rawAccess && rawId) {
        // 1) Push the JWT objects into your slice
        dispatch(
          fetchAuthTokenSucceeded({
            accessToken: rawAccess,
            idToken: rawId,
          }),
        )
        // 2) Return strings for immediate use (e.g. in Apollo link)
        return {
          accessToken: rawAccess.toString(),
          idToken: rawId.toString(),
        }
      }

      // no tokens → refresh token expired
      dispatch(
        fetchAuthTokenFailed(COGNITO_ERROR_MESSAGES.REFRESH_TOKEN_EXPIRED),
      )
      throw new Error('RefreshTokenExpired')
      // dispatch(
      //   pushMessageAlert({
      //     type: TAlertEnum.ERROR,
      //     message: SESSION_EXPIRED,
      //   }),
      // );
      // return { accessToken: null, idToken: null };
    } catch (err: any) {
      // true refresh‐token expiry → force sign-out upstream
      if (
        err.name === 'NotAuthorizedException' &&
        err.message.includes('Refresh Token has expired')
      ) {
        dispatch(
          fetchAuthTokenFailed(COGNITO_ERROR_MESSAGES.REFRESH_TOKEN_EXPIRED),
        )
        throw new Error('RefreshTokenExpired')
        // dispatch(
        //   pushMessageAlert({
        //     type: TAlertEnum.ERROR,
        //     message: SESSION_EXPIRED,
        //   }),
        // );
        // return { accessToken: null, idToken: null };
      }

      // network/throttle error → keep whatever was in state
      dispatch(fetchAuthTokenFailed(err.message))
      throw err
      // const prev = store.getState().auth.signedInUserData?.tokens;
      // return {
      //   accessToken: prev?.accessToken ?? null,
      //   idToken: prev?.idToken ?? null,
      // };
    }
  }

// export const fetchSession =
//   (isForced: boolean = false) =>
//   async (dispatch: AppDispatch) => {
//     try {
//       dispatch(setRequestLoading());
//       const options = isForced ? { forceRefresh: true } : undefined;
//       console.log("Fetching auth session with options:", options);
//       const { accessToken, idToken } = (await fetchAuthSession()).tokens ?? {};
//       console.log("Fetched tokens:", { accessToken, idToken });
//       if (idToken && accessToken) {
//         dispatch(
//           fetchAuthTokenSucceeded({
//             accessToken: (accessToken as JWT) || undefined,
//             idToken: (idToken as JWT) || undefined,
//           }),
//         );
//       } else {
//         console.log("fall into else condition");
//         dispatch(
//           fetchAuthTokenFailed(COGNITO_ERROR_MESSAGES.REFRESH_TOKEN_EXPIRED),
//         );
//         dispatch(
//           pushMessageAlert({
//             type: TAlertEnum.ERROR,
//             message: SESSION_EXPIRED,
//           }),
//         );
//       }
//       return { accessToken, idToken };
//     } catch (error) {
//       console.log(
//         error,
//         error instanceof AxiosError,
//         error instanceof Error,
//         "CHECKING-585-error",
//       );
//       if (error instanceof Error) {
//         console.log("Error in fetchSession:", error.message);
//         if (
//           error?.name === "NotAuthorizedException" &&
//           error?.message?.includes("Refresh Token has expired")
//         ) {
//           console.log("Refresh token expired, signing out user");
//           dispatch(
//             fetchAuthTokenFailed(COGNITO_ERROR_MESSAGES.REFRESH_TOKEN_EXPIRED),
//           );
//           dispatch(
//             pushMessageAlert({
//               type: TAlertEnum.ERROR,
//               message: SESSION_EXPIRED,
//             }),
//           );
//           // no return: next level (authLink or Hub) will sign the user out
//           return { accessToken: null, idToken: null };
//         } else {
//           // network / throttling / offline: keep existing tokens
//           console.warn("Non-fatal fetchSession error:", error.message);
//           const existing = store.getState().auth.signedInUserData?.tokens ?? {};
//           dispatch(fetchAuthTokenFailed(error.message));
//           return existing as { accessToken: any; idToken: any };
//         }
//       }
//     }
//   };

export const handleResetPasswordNextSteps =
  (output: ResetPasswordOutput) => async (): Promise<string> => {
    const { nextStep } = output
    switch (nextStep.resetPasswordStep) {
      case RESET_PASSWORD_CONFIRM_TYPE.CONFIRM_RESET_PASSWORD_WITH_CODE:
        return `Confirmation code was sent to ${nextStep.codeDeliveryDetails.deliveryMedium}`
      case RESET_PASSWORD_CONFIRM_TYPE.DONE:
        return RESET_PASSWORD_SUCCESS
      default:
        return ''
    }
  }

export const handleResetPassword =
  (username: string, callback?: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    try {
      dispatch(setRequestLoading())
      const response = await resetPassword({ username })
      if (
        response.isPasswordReset &&
        response.nextStep.resetPasswordStep ===
          RESET_PASSWORD_CONFIRM_TYPE.CONFIRM_RESET_PASSWORD_WITH_CODE
      )
        handleResetPasswordNextSteps(response)
      if (callback) {
        callback()
      }
      return response
    } catch (error) {
      if (error instanceof Error) {
        if (error?.name === NOT_FOUND_EXCEPTION) {
          dispatch(
            pushAlertMessage({
              type: TAlertEnum.ERROR,
              message: NOT_FOUND_MESSAGE,
            }),
          )
        } else if (error.name === LIMIT_EXCEED_EXCEPTION) {
          dispatch(
            pushMessageAlert({
              type: TAlertEnum.ERROR,
              message: LIMIT_EXCEED_MESSAGE,
            }),
          )
          dispatch(setError(FORGOT_LIMIT_EXCEED_EXCEPTION))
          return
        } else {
          dispatch(
            pushAlertMessage({
              type: TAlertEnum.ERROR,
              message: error.message,
            }),
          )
        }
        dispatch(setError(error.message))
      }
    }
  }

export const handleConfirmResetPassword =
  (
    { username, confirmationCode, newPassword }: ConfirmResetPasswordInput,
    callback?: VoidFunction,
  ) =>
  async (dispatch: AppDispatch) => {
    try {
      dispatch(setRequestLoading())
      const response = await confirmResetPassword({
        username,
        confirmationCode,
        newPassword,
      })
      if (callback) callback?.()
      return response
    } catch (error) {
      if (error instanceof Error) {
        if (callback) {
          if (error.name === CODE_MISMATCH_EXCEPTION) {
            dispatch(
              pushAlertMessage({
                type: TAlertEnum.ERROR,
                message: error.message,
              }),
            )
            dispatch(setError(INCORRECT_RESET_CODE_MSG))
            return
          }
          if (error.name === LIMIT_EXCEED_EXCEPTION) {
            dispatch(
              pushMessageAlert({
                type: TAlertEnum.ERROR,
                message: LIMIT_EXCEED_MESSAGE,
              }),
            )
            dispatch(setError(RESET_LIMIT_EXCEED_EXCEPTION))
            return
          }
        }
        dispatch(
          pushMessageAlert({
            type: TAlertEnum.ERROR,
            message: error.message,
          }),
        )
        dispatch(setError(error.message))
      }
    }
  }

export const handleUpdatePassword =
  (
    { oldPassword, newPassword }: UpdatePasswordInput,
    callback?: VoidFunction,
  ) =>
  async (dispatch: AppDispatch) => {
    try {
      dispatch(setRequestLoading())
      const response = await updatePassword({ oldPassword, newPassword })
      if (callback) callback?.()
      return response
    } catch (error) {
      if (error instanceof Error) {
        if (callback) {
          if (
            error.name === NOT_AUTHORIZED_EXCEPTION &&
            error.message === INVALID_USERNAME_PASSWORD
          ) {
            dispatch(setError(INVALID_OLD_PASSWORD_MSG))
            return
          }

          if (error.name === LIMIT_EXCEED_EXCEPTION) {
            dispatch(
              pushMessageAlert({
                type: TAlertEnum.ERROR,
                message: LIMIT_EXCEED_MESSAGE,
              }),
            )
            dispatch(setError(ATTEMPT_LIMIT_EXCEED_EXCEPTION))
            return
          }
          dispatch(
            pushMessageAlert({
              type: TAlertEnum.ERROR,
              message: `${error.message}`,
            }),
          )
        }
        dispatch(setError(error.message))
      }
    }
  }

export const handleMFATOTPSetup =
  (callback?: VoidFunction) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setRequestLoading())
      const totpSetupDetails = await setUpTOTP()
      const setupUri: any = totpSetupDetails.getSetupUri(config.appName)
      const decodedURI: string = decodeURI(setupUri)
      dispatch(setupMFATOTPSucceeded(decodedURI))
      if (callback) callback?.()
      return setupUri
    } catch (error) {
      if (error instanceof Error) {
        dispatch(setupMFATOTPFailed(error.message))
      }
    }
  }

export const handleMFATOTPVerification =
  (code: string, callback?: VoidFunction) => async (dispatch: AppDispatch) => {
    try {
      dispatch(setRequestLoading())
      const response = await verifyTOTPSetup({ code })
      if (callback) callback?.()
      return response
    } catch (error) {
      if (error instanceof Error) {
        if (callback) {
          if (
            error.name === ENABLE_SOFTWARE_TOKEN_MFA_EXCEPTION &&
            error.message === CODE_MISMATCH_MSG
          ) {
            dispatch(setError(INVALID_CODE_MESSAGE))
            return
          }
        }
        dispatch(setError(error.message))
      }
    }
  }

export const handleUpdateMFAPreference =
  (payload: UpdateMFAPreferenceInput, callback?: VoidFunction) =>
  async (dispatch: AppDispatch) => {
    try {
      dispatch(setRequestLoading())
      const response = await updateMFAPreference(payload)
      dispatch(MFAPreferenceSucceeded(response))
      if (callback) callback?.()
      return response
    } catch (error) {
      if (error instanceof Error) {
        dispatch(MFAPreferenceFailed(error.message))
      }
    }
  }

export const fetchMultiFAPreference = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setRequestLoading())
    const response: IMFAPreferenceDetails = await fetchMFAPreference()
    dispatch(MFAPreferenceFetchSucceeded(response))
  } catch (error) {
    if (error instanceof Error) {
      dispatch(MFAPreferenceFetchFailed(error.message))
    }
  }
}
