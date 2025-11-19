// import { lazy } from 'react'
import { AppRouteObject } from 'routes/types'
// import { loadbleLazy } from 'utils/functions'

// const SlackLoginRedirect = lazy(() =>
//   loadbleLazy(
//     () =>
//       import(
//         /* webpackChunkName: "SlackLoginRedirect" */ 'pages/Integrations/OtherSources/Slack'
//       ),
//   ),
// )
// const FacebookLoginRedirect = lazy(() =>
//   loadbleLazy(
//     () =>
//       import(
//         /* webpackChunkName: "FacebookLoginRedirect" */ 'pages/PostCallback/FacebookLoginRedirect'
//       ),
//   ),
// )

// const TiktokLoginRedirect = lazy(() =>
//   loadbleLazy(
//     () =>
//       import(
//         /* webpackChunkName: "TiktokLoginRedirect" */ 'pages/PostCallback/TiktokLoginRedirect'
//       ),
//   ),
// )

// const GoogleLoginRedirect = lazy(() =>
//   loadbleLazy(
//     () =>
//       import(
//         /* webpackChunkName: "GoogleLoginRedirect" */ 'pages/PostCallback/GoogleLoginRedirect'
//       ),
//   ),
// )

// const FaqDetail = lazy(() =>
//   loadbleLazy(
//     () =>
//       import(/* webpackChunkName: "FaqDetail" */ "pages/LookFaqs/FaqDetail"),
//   ),
// );

// const Faqs = lazy(() =>
//   loadbleLazy(() => import(/* webpackChunkName: "Faqs" */ "pages/LookFaqs")),
// );

// const HelpAndSupport = lazy(() =>
//   loadbleLazy(
//     () => import(/* webpackChunkName: "HelpAndSupport" */ 'pages/Help'),
//   ),
// )

const extraRoutes: AppRouteObject[] = [
  {
    path: '/redirect/facebook',
    // element: <FacebookLoginRedirect />,
    element: <div>Facebook Redirect Page</div>,
  },
  {
    path: '/slack/redirect',
    // element: <SlackLoginRedirect />,
    element: <div>Slack Redirect Page</div>,
  },
  {
    path: '/redirect/tiktok',
    // element: <TiktokLoginRedirect />,
    element: <div>Tiktok Redirect Page</div>,
  },
  {
    path: '/redirect/google',
    // element: <GoogleLoginRedirect />,
    element: <div>Google Redirect Page</div>,
  },
  // {
  //   path: "/faqs",
  //   element: <Faqs />,
  //   isRouteInSidebar: false,
  // },
  // {
  //   path: "/faqs/service/:service",
  //   element: <FaqDetail showSidebar />,
  //   isRouteInSidebar: false,
  // },
  // {
  //   path: "/faqs/:id",
  //   element: <FaqDetail />,
  //   isRouteInSidebar: false,
  // },
  {
    path: '/contact-us',
    element: (
      <div className="px-24">
        {/* <HelpAndSupport contactUsPage /> */}
        <div>Help and Support Page</div>
      </div>
    ),
    isRouteInSidebar: false,
  },
]

export default extraRoutes
