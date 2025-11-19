// import { FE_CATEGORIES_LIST } from "gql/funnelEngine/category";
import { OperationVariables, TypedDocumentNode } from '@apollo/client'
// import { FE_MARKET_ANGLE_LIST } from "gql/funnelEngine/marketAngle/queries";
// import { FE_REVENUE_STREAMS_LIST } from "gql/funnelEngine/revenueStreams/queries";
// import { FE_TRAFFIC_SOURCES_DD } from "gql/funnelEngine/shared/queries";
// import { FE_SUB_VERTICALS_LIST_PAGINATED } from "gql/funnelEngine/subVertical/queries";
// import { FE_VENDORS_LIST } from "gql/funnelEngine/vendor";
// import { FE_VERTICALS_LIST_PAGINATED } from "gql/funnelEngine/vertical/queries";
// import { FE_VERTICALS_LIST_PAGINATED } from "gql/funnelEngine/vertical/queries";
import store from 'stores/store'

const MAX_KEYWORDS_TO_COPY = 30
const DEFAULT_SELECT_PAGE_SIZE = 20

const DELAY_WINDOW_CLOSE = 3000

enum BUTTON_LABELS {
  CREATE = 'Create',
  UPDATE = 'Update',
}

const SCREEN_WIDTH_SIZES = {
  sm: 567.98,
  md: 767.98,
  lg: 991.98,
}

const EMPTY_NOTIFICATION_MESSAGE = "You're all caught up\nNice work!"
const EMPTY_NOTIFICATION_MESSAGE_READ =
  "You're all caught up! No new notifications at the moment."

const FAILURE_MESSAGE = 'Unable to fetch data'
const DELETE_ERROR_MESSAGE = 'Unable to remove'
const SAVE_ERROR_MESSAGE = 'Unable to save'
const INTERNAL_SERVER_ERROR = 'Something went wrong'
const ALL_LABEL = 'All'
const COMING_SOON = 'Coming soon'
const RESET_SETTING_MESSAGE = 'Settings have been restored to default'
const DEFAULT_PAGE_NO = 1
const PAGE_SIZE_100 = 100
const PAGE_SIZE_20 = 20
const LOGO_ALT_TEXT = 'logo'
const GHOST_USER_EMAIL_HEADER = 'x-auth-email'
const MAX_PIN_LIMIT = 5

// const VENDORS_API_KEYS = {
//   funnelEngine: {
//     queryName: FE_VENDORS_LIST,
//     dataKey: 'feVendors',
//   },
// }

// const REVENUESTREAMS_API_KEYS = {
//   funnelEngine: {
//     queryName: FE_REVENUE_STREAMS_LIST,
//     dataKey: 'feRevenueStreams',
//   },
//   s2s: {
//     queryName: FE_REVENUE_STREAMS_LIST,
//     dataKey: 'feRevenueStreams',
//   },
// }

export interface PlatformConfig<
  QueryResult,
  QueryVariables extends OperationVariables,
> {
  queryName: TypedDocumentNode<QueryResult, QueryVariables>
  dataKey: string
}
const FMS_SERVICE = 'fms'
const S2S_SERVICE = 's2s'
const DMS_SERVICE = 'dms'
const CREW_CONTROL_SERVICE = 'crewControl'
const FUNNEL_ENGINE_SERVICE = 'funnelEngine'

// const CATEGORIES_API_KEYS = {
//   funnelEngine: {
//     queryName: FE_CATEGORIES_LIST,
//     dataKey: 'feCategories',
//   },
// }

// const VENDORSACCOUNTS_API_KEYS = {
//   funnelEngine: {
//     queryName: FE_VENDOR_ACCOUNTS_LIST_PAGINATED,
//     dataKey: 'feVendorAccounts',
//   },
// }
// TODO: Raghav will check it later
// const VERTICAL_API_KEYS = {
//   funnelEngine: {
//     queryName: FE_VERTICALS_LIST_PAGINATED,
//     dataKey: 'feVerticals',
//   },
//   // s2s: {
//   //   queryName: S2S_GET_VERTICAL_WITH_PAGINATION,
//   //   dataKey: "s2sVerticals",
//   // },
// }

// const SUBVERTICAL_API_KEYS = {
//   funnelEngine: {
//     queryName: FE_SUB_VERTICALS_LIST_PAGINATED,
//     dataKey: 'feSubVerticals',
//   },
// }

const UMS_NOTIFICATION_MSG = 'ums_meta_data_update'

// const MARKETINGANGLE_API_KEYS = {
//   funnelEngine: {
//     queryName: FE_MARKET_ANGLE_LIST,
//     dataKey: 'feMarketingAngles',
//   },
// }

enum USER_TYPE {
  INTERNAL = 'INTERNAL',
  EXTERNAL = 'EXTERNAL',
}

enum SETTINGS_TAB_ENUM {
  PROFILE = 'profile',
  NOTIFICATIONS = 'notifications',
  DEFAULT_SETTINGS = 'configurations',
  NOMENCLATURE = 'nomenclature',
}

enum NOTIFY_SETTING_TAB_KEY_ENUM {
  EMAIL = 'email',
  SLACK = 'slack',
  TELEGRAM = 'telegram',
  SYSTEM = 'system-alerts',
}

enum TRAFFIC_SOURCES {
  FACEBOOK = 'facebook',
  GOOGLE = 'google',
  TIKTOK = 'tiktok',
  TABOOLA = 'taboola',
  BIGO = 'bigo',
  SMARTNEWS = 'smartnews',
}

export {
  SIDEBAR_DASHBOARD_ROUTER_ID,
  MODAL_SIZES,
  SIDEBAR_WIDTHS,
  DEFAULT_TABLE_VALUE,
  ALL,
  DRAWER_SIZES,
  PROS_CONS_ID,
  VIEW_ASSET_PARAM,
  MAX_KEYWORDS_TO_COPY,
  DELAY_WINDOW_CLOSE,
  DEFAULT_SIDEBAR_OPEN,
  IS_DEFAULT_THEME_DARK,
  GLOBAL_DATE_FORMAT,
  ERROR_RESPONSE_CODES,
  BUTTON_LABELS,
  DEFAULT_TIMEZONE,
  GLOBAL_DATE_TIME_FORMAT,
  DEFAULT_SELECT_PAGE_SIZE,
  EMPTY_NOTIFICATION_MESSAGE,
  EMPTY_NOTIFICATION_MESSAGE_READ,
  CURRENCY_TYPE_USD_SYMBOL,
  POPUP_WINDOW_DIMENSIONS,
  REDIRECT_URL_KEY,
  FIRST_LETTER_CAPITAL_CLASSNAME,
  DEFAULT_TIMEZONE_NEXUS,
  DEFAULT_TIMEZONE_NEXUS_NEWSBREAK,
  NEXUS_NEWSBREAK_PLATFORM_ID,
  SCREEN_WIDTH_SIZES,
  HYPHEN,

  //
  INTERNAL_SERVER_ERROR,
  DELETE_ERROR_MESSAGE,
  FAILURE_MESSAGE,
  SAVE_ERROR_MESSAGE,
  ALL_LABEL,
  COMING_SOON,
  DEFAULT_PAGE_NO,
  PAGE_SIZE_100,
  PAGE_SIZE_20,
  RESET_SETTING_MESSAGE,
  LOGO_ALT_TEXT,
  GHOST_USER_EMAIL_HEADER,
  MAX_PIN_LIMIT,
  //
  // CATEGORIES_API_KEYS,
  // PLATFORMS_API_KEYS,
  // VENDORS_API_KEYS,
  // REVENUESTREAMS_API_KEYS,
  // VENDORSACCOUNTS_API_KEYS,
  // MARKETINGANGLE_API_KEYS,
  // VERTICAL_API_KEYS,
  // SUBVERTICAL_API_KEYS,
  FMS_SERVICE,
  S2S_SERVICE,
  DMS_SERVICE,
  CREW_CONTROL_SERVICE,
  FUNNEL_ENGINE_SERVICE,
  USER_TYPE,
  NOTIFY_SETTING_TAB_KEY_ENUM,
  SETTINGS_TAB_ENUM,
  TRAFFIC_SOURCES,
  UMS_NOTIFICATION_MSG,
}

export interface IListForDropdown {
  id: string
  name: string
}

export enum ENTITY_TYPE {
  AGENCY = 'agency',
  TEAM = 'team',
  MEMBER = 'member',
  FRONT = 'front',
  ROLES_AND_PERMISSION = 'ROLES_AND_PERMISSION',
}

export * from './lookTable'
export * from './messages'
export * from './types'
export * from './enums'

// import { FE_TRAFFIC_SOURCES_DD } from 'gql/funnelEngine/shared/queries'
// import { FE_VENDOR_ACCOUNTS_LIST_PAGINATED } from 'gql/funnelEngine/vendorAccount/queries'
// import { DMS_GET_PLATFORMS } from 'gql/tools/dms'
// import { S2S_GET_PLATFORMS } from 'gql/tools/s2s/queries'

const SIDEBAR_DASHBOARD_ROUTER_ID = 'dashboard-wrapper'
const DEFAULT_TABLE_VALUE = 'NA'

const HYPHEN = '-'
const PROS_CONS_ID = 'pros_cons'

const GLOBAL_DATE_FORMAT = 'YYYY-MM-DD'
const GLOBAL_DATE_TIME_FORMAT = 'YYYY-MM-DD HH:mm:ss'
const DEFAULT_TIMEZONE = 'UTC'
const DEFAULT_TIMEZONE_NEXUS = 'UTC'
const DEFAULT_TIMEZONE_NEXUS_NEWSBREAK = 'PST8PDT'
const NEXUS_NEWSBREAK_PLATFORM_ID = '6'
const VIEW_ASSET_PARAM = 'view'
const CURRENCY_TYPE_USD_SYMBOL = '$'
const ALL = 'all'

const REDIRECT_URL_KEY = 'redirect'

const POPUP_WINDOW_DIMENSIONS = {
  height: 800,
  width: 600,
}

const MODAL_SIZES = {
  sm: 520,
  md: 780,
  md_lg: 800,
  lg: 950,
  xl: 1100,
}

const DRAWER_SIZES = {
  xs: 378,
  sm: 520,
  md: 736,
  lg: 940,
  xl: 1092,
  // Dynamic calculation to avoid circular dependency with store
  get xxl() {
    const isSideBarOpen = store.getState().generalSettings.sidebarOpened
    return isSideBarOpen ? 'calc(100% - 240px)' : 'calc(100% - 64px)' // 240px/64px is the width of the sidebar
  },
}

const FIRST_LETTER_CAPITAL_CLASSNAME = 'first-letter-capital'

const DEFAULT_SIDEBAR_OPEN = true
const IS_DEFAULT_THEME_DARK = true

const SIDEBAR_WIDTHS = {
  opened: 240,
  closed: 64,
}

enum ERROR_RESPONSE_CODES {
  BadUserInput = 'BAD_USER_INPUT',
  Forbidden = 'FORBIDDEN',
  UnAuthorized = 'UNAUTHORIZED',
  NotFound = 'NOT_FOUND',
  InternalServerError = 'INTERNAL_ERROR',
  BadRequest = 'BAD_REQUEST',
  Downstream = 'DOWNSTREAM_SERVICE_ERROR',
}

enum MARKETING_ANGLE_SEGMENTED_OPTIONS {
  SELECT = 'Select',
  CREATE_NEW = 'Create new',
}
// const PLATFORMS_API_KEYS = {
//   //TODO: Rajat will fix this later
//   // fms: {
//   //   queryName: FE_TRAFFIC_SOURCES,
//   //   dataKey: "feTrafficSources",
//   // },
//   s2s: {
//     queryName: S2S_GET_PLATFORMS,
//     dataKey: 's2sPlatforms',
//   },
//   dms: {
//     queryName: DMS_GET_PLATFORMS,
//     dataKey: 'dmsPlatforms',
//   },
//   // crewControl: {
//   //   queryName: FE_TRAFFIC_SOURCES,
//   //   dataKey: "feTrafficSources",
//   // },
//   funnelEngine: {
//     queryName: FE_TRAFFIC_SOURCES_DD,
//     dataKey: 'feTrafficSources',
//   },
// }

export { MARKETING_ANGLE_SEGMENTED_OPTIONS }
