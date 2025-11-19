import { Flex } from 'antd'
import { ReactNode, Suspense } from 'react'
// import { UIMatch, useLocation, useMatches } from "react-router";
// import ImageTitleContent from "../ImageTitleContent";
// import { AppRouteExtraObject } from "routes/types";
import { IMAGE_URL } from 'utils/constants/images'

type Props = {
  children: ReactNode
}

const AuthWrapper = ({ children }: Props) => {
  // const matches = useMatches() as UIMatch<unknown, AppRouteExtraObject>[];
  // const location = useLocation();

  /**
   * getting static route level data (authSideContent) from routeObject
   */
  // const sideContentData = matches.find(
  //   (it) => it.pathname === location.pathname,
  // )?.handle?.authSideContent;

  return (
    <Flex justify="center" align="center" className="auth-wrapper">
      <div className="text-center no-show-media auth-wrapper-left">
        <Flex vertical gap={20} className="h-100">
          <img
            src={IMAGE_URL.LOOKFINITY_LOGO}
            alt="Lookfinity"
            className="flex-none mr-auto login-logo"
          />
          <div className="flex-1 align-content-center">
            {/* <ImageTitleContent
              image={
                typeof sideContentData?.image === "string"
                  ? sideContentData?.image
                  : ""
              }
              title={sideContentData?.title ?? ""}
              subTitle={sideContentData?.subTitle ?? ""}
            /> */}
          </div>
        </Flex>
      </div>

      <div className="auth-wrapper-right">
        <div className="max-w-500px m-0-auto w-100">
          {/* this suspense responsible for lazily load auth forms */}
          <Suspense fallback={<div className="app-fallback-loader" />}>
            {children}
          </Suspense>
        </div>
      </div>
    </Flex>
  )
}

export default AuthWrapper
