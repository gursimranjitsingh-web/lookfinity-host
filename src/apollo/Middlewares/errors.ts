import { ApolloLink, ServerError } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { ERROR_RESPONSE_CODES } from "utils/constants";
import store from "stores/store";
import { pushMessageAlert } from "stores/alert/services";
import { signout, TAlertEnum } from "stores";
import * as Sentry from "@sentry/react";

const isServerError = (error: ServerError | Error): error is ServerError =>
  "statusCode" in error;
/**
 *  Middleware for handling 500 and 4** API status code
 **/

const errorLink: ApolloLink = onError(({ networkError, graphQLErrors }) => {
  const showErrorMessage = (msg: string) => {
    store.dispatch(pushMessageAlert({ type: TAlertEnum.ERROR, message: msg }));
  };
  if (
    networkError &&
    isServerError(networkError) &&
    networkError.statusCode === 400
  ) {
    if (typeof networkError.result !== "string") {
      networkError.result.errors.forEach((err: Error) => {
        showErrorMessage(err.message);
        Sentry.captureException(err);
      });
    } else {
      // Capture general network errors
      Sentry.captureException(networkError);
    }
  } else if (graphQLErrors) {
    // As discussed with BE, errors will only be coming at first index
    const graphQlErrorState = graphQLErrors[0];
    const errorCode = graphQlErrorState?.extensions?.code;
    Sentry.captureMessage("GraphQL FE Error", {
      level: "error",
      extra: {
        message: graphQlErrorState.message,
        code: errorCode,
        locations: graphQlErrorState.locations,
        path: graphQlErrorState.path,
      },
    });
    if (
      [
        ERROR_RESPONSE_CODES.BadRequest,
        ERROR_RESPONSE_CODES.Forbidden,
        ERROR_RESPONSE_CODES.InternalServerError,
        ERROR_RESPONSE_CODES.NotFound,
        ERROR_RESPONSE_CODES.Downstream,
      ].includes(errorCode as ERROR_RESPONSE_CODES)
    ) {
      showErrorMessage(graphQlErrorState.message);
    } else if (ERROR_RESPONSE_CODES.UnAuthorized === errorCode) {
      store.dispatch(signout());
      showErrorMessage(graphQlErrorState.message);
    }
  }
});

export default errorLink;
