import { RouteObject, createBrowserRouter } from 'react-router-dom'
import AppCrashBoundary from 'components/AppCrashBoundary'
import * as Sentry from '@sentry/react'

// import { loadbleLazy } from 'utils/functions'
// import { lazy } from 'react'
import { AppRouteObject } from './types'
import NotFound from 'components/layout/NotFound'
import Root from './Root'
import privateRoutes from './private'
import publicRoutes from './public'
import extraRoutes from './extra'

const sentryCreateBrowserRouter =
  Sentry.wrapCreateBrowserRouter(createBrowserRouter)

// const LinkExpired = lazy(() =>
//   loadbleLazy(
//     () =>
//       import(
//         /* webpackChunkName: "LinkExpired" */ 'pages/Auth/Register/LinkExpired'
//       ),
//   ),
// )

/**
 * This file setup the BrowserRouter and returns Router
 * A Root level component added into it which gives Outlet to render the components on route change
 * And configuring Public and Private routes separately
 */
const routes: AppRouteObject[] = [
  {
    path: '/',
    element: <Root />,
    errorElement: <AppCrashBoundary />,
    children: [
      ...privateRoutes,
      ...publicRoutes,
      ...extraRoutes,
      // {
      //   path: 'expired',
      //   element: <LinkExpired />,
      // },
      {
        path: 'not-found',
        element: <NotFound />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]

const AppRouter = sentryCreateBrowserRouter(routes as RouteObject[])

export const appNavigate = AppRouter.navigate
export default AppRouter
