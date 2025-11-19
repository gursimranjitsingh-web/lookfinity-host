import { ReactNode } from 'react'
import { NonIndexRouteObject } from 'react-router'

type AppRouteObject = Omit<NonIndexRouteObject, 'handle'> & {
  /**
   * provide name to the sidenav
   */
  sideNavName?: string
  /**
   * provide name of the AntD icon, used to create sidenav icon
   */
  iconType?: string
  /**
   * to make the route show in sidebar menu
   */
  isRouteInSidebar?: boolean
  /**
   * flag to check whether children will create a subMenu or not
   */
  isSubMenu?: boolean
  /**
   * child routes, if child routes are not in sidebar then provide: isRouteInSidebar=false and isSubMenu=false
   * else if route is in sidebar but it's children not suppose to show like a submenu then: isRouteInSidebar=true and isSubMenu=false
   */
  children?: AppRouteObject[]
  /**
   * handle to be used to send route specific data like in our case breadCrumb
   */
  handle?: AppRouteExtraObject
  /**
   * route permission array to provide to check sidebar menu creation according to permission
   */
  routePermissions?: Array<string>
  dynamicReportNav?: boolean
  pathKey?: string
  tag?: ReactNode
}

type AppRouteExtraObject = {
  breadCrumb?: string
  authSideContent?: { image: unknown; title: string; subTitle: string }
}

export type { AppRouteObject, AppRouteExtraObject }
