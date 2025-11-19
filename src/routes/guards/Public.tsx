import { FC } from 'react'
import { Outlet, Navigate, useSearchParams } from 'react-router-dom'
import { LFState, useAppSelector } from 'stores'
import { REDIRECT_URL_KEY } from 'utils/constants'
import { DASHBOARD } from 'routes/constants'
import AuthWrapper from 'components/layout/AuthWrapper'

const PublicGuard: FC = () => {
  const [searchParams] = useSearchParams()

  const { signedInUserData } = useAppSelector((state: LFState) => state.auth)
  const isUserLoggedOut = !signedInUserData?.tokens?.idToken

  if (isUserLoggedOut) {
    return (
      <AuthWrapper>
        <Outlet />
      </AuthWrapper>
    )
  }

  const redirectUrl = searchParams.has(REDIRECT_URL_KEY)
    ? searchParams.get(REDIRECT_URL_KEY)?.toString()
    : DASHBOARD

  return <Navigate to={redirectUrl!} />
}

export default PublicGuard
