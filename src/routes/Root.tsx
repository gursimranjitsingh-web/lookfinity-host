import { Layout } from 'antd'
import { FC, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import dayjs from 'dayjs'
import updateLocale from 'dayjs/plugin/updateLocale'
// import { useVersionChecker } from 'hooks'
import store from 'stores/store'
import { setSentryUserInfo } from 'logger'

const { Content } = Layout
type UserData = {
  email?: string
  id?: string
  phoneNumber?: string
  fullName?: string
  role?: { name?: string }
  front?: { id?: string; name?: string }
  team?: { id?: string; name?: string }
  agency?: { id?: string; name?: string; email?: string }
}

const Root: FC = () => {
  const { pathname } = useLocation()
  // TODO - Gursimranjit: Enable version checker after fixing issues
  // useVersionChecker()
  dayjs.extend(updateLocale)
  dayjs.updateLocale('en', {
    relativeTime: {
      future: 'in %s',
      past: '%s ago',
      s: 'a few seconds',
      m: 'a minute',
      mm: '%d minutes',
      h: 'an hour',
      hh: '%d hours',
      d: 'day',
      dd: '%d days',
      M: 'month',
      MM: '%d months',
      y: 'year',
      yy: '%d years',
    },
  })

  // this is for scroll to top after navigate
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const userData: UserData = (store.getState().auth.userData as UserData) ?? {}

  const userInfo = {
    userEmail: userData?.email ?? undefined,
    userID: userData?.id ?? undefined,
    userPhoneNumber: userData?.phoneNumber ?? undefined,
    userName: userData?.fullName ?? undefined,
    userRole: userData?.role?.name ?? undefined,
    userFrontID: userData?.front?.id ?? undefined,
    userFrontName: userData?.front?.name ?? undefined,
    userTeamID: userData?.team?.id ?? undefined,
    userTeamName: userData?.team?.name ?? undefined,
    userAgencyID: userData?.agency?.id ?? undefined,
    userAgencyName: userData?.agency?.name ?? undefined,
    userAgencyEmail: userData?.agency?.email ?? undefined,
  }

  useEffect(() => {
    setSentryUserInfo(userInfo)
  }, [userInfo])

  return (
    <Layout>
      <Content>
        <Outlet />
      </Content>
    </Layout>
  )
}

export default Root
