import PublicGuard from '../guards/Public'
import { AppRouteObject } from '../types'
// import { loadbleLazy } from 'utils/functions'
import { AUTH_SIDE_DATA } from 'utils/constants'

// const Login = lazy(() =>
//   loadbleLazy(() => import(/* webpackChunkName: "Login" */ 'pages/Auth/Login')),
// )

// const Register = lazy(() =>
//   loadbleLazy(
//     () => import(/* webpackChunkName: "Register" */ 'pages/Auth/Register'),
//   ),
// )

// const ForgotPassword = lazy(() =>
//   loadbleLazy(
//     () =>
//       import(
//         /* webpackChunkName: "ForgotPassword" */ 'pages/Auth/ForgotPassword'
//       ),
//   ),
// )
// const ResetPassword = lazy(() =>
//   loadbleLazy(
//     () =>
//       import(
//         /* webpackChunkName: "ResetPassword" */ 'pages/Auth/ResetPassword'
//       ),
//   ),
// )

const publicRoutes: AppRouteObject[] = [
  {
    path: '/',
    element: <PublicGuard />,
    children: [
      {
        path: 'login',
        // element: <Login />,
        element: <div>Login Page</div>,
        handle: { authSideContent: AUTH_SIDE_DATA.login },
      },
      {
        path: 'register',
        element: <div>Register Page</div>,
        handle: { authSideContent: AUTH_SIDE_DATA.register },
      },
      {
        path: 'forgotPassword',
        element: <div>Forgotpass Page</div>,
        handle: { authSideContent: AUTH_SIDE_DATA.forgotPassword },
      },
      {
        path: 'resetPassword',
        element: <div>Resetpass Page</div>,
        handle: { authSideContent: AUTH_SIDE_DATA.resetPassword },
      },
    ] as AppRouteObject[],
  },
]

export default publicRoutes
