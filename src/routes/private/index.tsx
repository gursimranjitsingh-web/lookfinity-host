import { AppRouteObject } from '../types'
import PrivateGuard from '../guards/Private'
import { SIDEBAR_DASHBOARD_ROUTER_ID } from 'utils/constants'
import { ActiveTabEnum } from '__generated__/graphql'
import Dashboard from 'pages/Dashboard'

// todo: pathKey - Used to match routes with backend activeTabs array for dynamic sidebar visibility control based on isVisible property
const privateRoutes: AppRouteObject[] = [
  {
    path: '/',
    element: <PrivateGuard />,
    // this id is mandatory for creating sidebar navigations so don't remove it
    id: SIDEBAR_DASHBOARD_ROUTER_ID,
    children: [
      {
        path: '',
        element: <Dashboard />,
        handle: { breadCrumb: 'Dashboard' },
      },
      {
        path: 'dashboard',
        pathKey: ActiveTabEnum.Dashboard,
        element: <Dashboard />,
        isRouteInSidebar: true,
        sideNavName: 'Dashboard',
        iconType: 'nav-dashboard-svg',
        handle: { breadCrumb: 'Dashboard' },
      },
      // {
      //   path: 'auth-token',
      //   isRouteInSidebar: false,
      //   element: <LookToken />,
      // },
      // {
      //   path: 'help',
      //   pathKey: ActiveTabEnum.HelpAndSupport,
      //   isRouteInSidebar: false,
      //   element: <HelpAndSupport />,
      //   sideNavName: 'Help & Support',
      //   handle: { breadCrumb: 'Help & Support' },
      // },
      // {
      //   path: 'media-uploader',
      //   isRouteInSidebar: false,
      //   element: <MediaUploader />,
      // },
      // ...reportsRoutes,
      // ...nexusRoutes,
      // ...funnelEngineRoutes,
      // ...integrationRoutes,
      // ...playgroundRoutes,
      // ...spyder,
      // ...maximizer,
      // ...scoreBoardRoutes,
      // ...fms,
      // ...launch,
      // ...adGenesisRoutes,
      // ...tools,
      // ...operationFeeRoutes,
      // ...crewControlRoutes,
      // ...cps,
      // ...landingPageRoutes,
      // ...settings,
      // ...newUpdatesRoutes,
      // ...downloadAppRoutes,
    ] as AppRouteObject[],
  },
]

export default privateRoutes
