import { FC } from "react";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import { LFState, useAppSelector } from "stores";
import { REDIRECT_URL_KEY } from "utils/constants";
import DashboardWrapper from "components/layout/DashboardWrapper";
import { LOGIN } from "routes/constants";

const PrivateGuard: FC = () => {
  const location = useLocation();
  const isManualLogout = useAppSelector(
    (state: LFState) => state.auth.isLogoutManually,
  );
  const { signedInUserData } = useAppSelector((state: LFState) => state.auth);
  const isUserLoggedIn = signedInUserData?.tokens?.idToken;

  if (isUserLoggedIn) {
    return (
      <DashboardWrapper>
        <Outlet />
      </DashboardWrapper>
    );
  }

  const redirectUrl = isManualLogout
    ? LOGIN
    : `${LOGIN}?${REDIRECT_URL_KEY}=${location.pathname}${location.search}`;

  return <Navigate to={redirectUrl} />;
};

export default PrivateGuard;
