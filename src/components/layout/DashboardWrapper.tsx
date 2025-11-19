import { ReactNode, Suspense, useEffect } from 'react'
import { Layout, Spin } from 'antd'
// import LookTour from "components/ui/LookTour";
// import Header from './Header'
// import SideBar from './SideBar'
import { LFState, useAppDispatch, useAppSelector } from 'stores'
import {
  SCREEN_WIDTH_SIZES,
  // SERVICE_KEYS,
  SIDEBAR_WIDTHS,
} from 'utils/constants'
import { toggleSidebarNav } from 'stores/generalSettings'
import { useCcMe } from 'gql/auth'
// import { useFetchCcColumnSettings } from "gql/tableSetting";
// import { useCcAssetsFunnelTypes } from 'gql/crewControl/shared'
// import { useGetServiceWiseNotifications } from 'gql/notifications'

const { Content } = Layout

type Props = {
  children: ReactNode
}

const DashboardWrapper = ({ children }: Props) => {
  const appStore = useAppSelector((store: LFState) => store)
  const isSideBarOpen = appStore.generalSettings.sidebarOpened
  const dispatch = useAppDispatch()

  // const { ccAssetsFunnelTypeFetch } = useCcAssetsFunnelTypes()
  const { fetcher, loading } = useCcMe()
  // const { fetchTableColumnSetting } = useFetchCcColumnSettings();

  // const isNewUpdates = useAppSelector((state) => state.newUpdates)
  // const { fetchNotifications } = useGetServiceWiseNotifications(
  //   SERVICE_KEYS.NEW_UPDATES,
  // )

  // useEffect(() => {
  //   if (isNewUpdates) {
  //     fetchNotifications()
  //   }
  // }, [isNewUpdates])

  useEffect(() => {
    if (!isSideBarOpen) {
      document.body.classList.add('sidebar-collapsed')
    } else {
      document.body.classList.remove('sidebar-collapsed')
    }
  }, [isSideBarOpen])

  useEffect(() => {
    dispatch({ type: 'tableConfig/resetTableConfig' }) // Here we can clear table column setting

    // ccAssetsFunnelTypeFetch()
    fetcher()
    // fetchTableColumnSetting();

    const scrollHandler = () => {
      if (window.screen.width < SCREEN_WIDTH_SIZES.md) {
        dispatch(toggleSidebarNav(false))
      }
    }
    window.addEventListener('resize', scrollHandler)
    return () => {
      window.removeEventListener('resize', scrollHandler)
    }
  }, [])

  // const onSideBarOpenCloseStatusHandler = () => {
  //   dispatch(toggleSidebarNav(!isSideBarOpen))
  // }

  if (loading) return <Spin fullscreen />

  return (
    <Layout className="dashboard">
      {/* <SideBar isSideBarOpen={isSideBarOpen} /> */}
      <Layout
        className="dashboard-inner-layout position-relative"
        style={{
          marginLeft: isSideBarOpen
            ? SIDEBAR_WIDTHS.opened
            : SIDEBAR_WIDTHS.closed,
        }}
      >
        {/* <Header
          isSideBarOpen={isSideBarOpen}
          onSideBarCollapseButtonHandler={onSideBarOpenCloseStatusHandler}
        /> */}
        {/* this suspense responsible for lazily load dashboard inner pages */}
        <Suspense
          fallback={
            <>
              <div className="app-fallback-loader" />
              <div className="look-commond-loader">
                <Spin />
              </div>
            </>
          }
        >
          <Content className="content">
            {/* Our Main App Pages will render here */}
            {children}
          </Content>

          {/* TODO - Gursimranjit: Enable LookTour after fixing issues */}
          {/* <LookTour /> */}
        </Suspense>
      </Layout>
    </Layout>
  )
}

export default DashboardWrapper
