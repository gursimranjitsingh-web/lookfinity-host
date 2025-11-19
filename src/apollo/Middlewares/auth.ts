import { ApolloLink, Observable } from "@apollo/client";
import store from "stores/store";
import { fetchSession, ReturnedTokens } from "stores/auth/services";
import * as Sentry from "@sentry/react";
import { GHOST_USER_EMAIL_HEADER } from "utils/constants";
import { pushMessageAlert } from "stores/alert/services";
import { TAlertEnum } from "stores";

const authLink = new ApolloLink((operation, forward) => {

  return new Observable((observer) => {
    // 1) dispatch your thunk (auto-refresh if needed)
    store
      .dispatch(fetchSession())
      .then((tokens: ReturnedTokens) => {
        const token = tokens.idToken || "";

        if (!token) {
          // forced‐signout path
          throw new Error("SessionExpired");
        }

        // 2) Sentry breadcrumb
        Sentry.addBreadcrumb({
          category: "graphql",
          message: token
            ? "GraphQL request with fresh idToken"
            : "GraphQL request without idToken",
          level: "info",
        });

        // 3) apply headers
        const email = localStorage.getItem(GHOST_USER_EMAIL_HEADER);
        operation.setContext(({ headers = {} }) => ({
          headers: {
            ...headers,
            authorization: token, // or `Bearer ${token}` if your backend requires it
            ...(email ? { [GHOST_USER_EMAIL_HEADER]: email } : {}),
           "Referer-Path": location.pathname + location.search,
          },
        }));

        // 4) fire the request
        forward(operation).subscribe({
          next: (res) => observer.next(res),
          error: (err) => observer.error(err),
          complete: () => observer.complete(),
        });
      })
      .catch((error) => {
        if (
          error.message === "RefreshTokenExpired" ||
          error.message === "SessionExpired"
        ) {
          store.dispatch(
            pushMessageAlert({
              type: TAlertEnum.ERROR,
              message: "Session expired. Please sign in again.",
            }),
          );
          // store.dispatch(signout());
        }
        // something went wrong in fetchSession()
        observer.error(error);
      });
  });
});

export default authLink;
