enum CREW_CONTROL_PERMISSIONS {
  CC_INVITE_AGENCY = "cc_invite_agency",
  CC_INVITE_MEMBERS = "cc_invite_user",
  CC_DEACTIVATE_AGENCY = "cc_deactivate_agency",
  CC_READ_ALL_MEMBERS = "cc_read_all_user",
  CC_CREATE_FRONT = "cc_create_front",
  CC_READ_FRONT = "cc_read_front",
  CC_READ_FRONT_MEMBERS = "cc_read_front_user",
  CC_ADD_FRONT_MEMBERS = "cc_add_front_user",
  CC_CREATE_TEAM = "cc_create_team",
  CC_READ_TEAM = "cc_read_team",
  CC_READ_TEAM_MEMBERS = "cc_read_team_user",
  CC_ADD_TEAM_MEMBERS = "cc_add_team_user",
  CC_DEACTIVATE_MEMBERS = "cc_deactivate_user",
  CC_CREATE_PERMISSION = "cc_create_permission",
  CC_READ_PERMISSION = "cc_read_permission",
  CC_CREATE_ROLE = "cc_create_role",
  CC_READ_ROLE = "cc_read_role",
  CC_READ_ASSETS = "cc_read_assets",
  CC_EDIT_AGENCY = "cc_edit_agency",
  CC_READ_USER = "cc_read_user",
  CC_READ_AGENCY = "cc_read_agency",
  CC_VIEW_AGENCY_USER_ASSETS = "cc_view_agency_user_assets",
  CC_VIEW_FRONT_USER_ASSETS = "cc_view_front_user_assets",
  CC_VIEW_TEAM_USER_ASSETS = "cc_view_team_user_assets",
  CC_READ_AGENCY_ASSETS = "cc_read_agency_assets",
  CC_READ_ALL_TEAM_ASSETS = "cc_read_team_assets",
  CC_READ_ALL_MEMBER_ASSETS = "cc_read_user_assets",
  CC_READ_FRONT_CONFIG = "cc_read_front_assets",
  CC_READ_TEAM_CONFIG = "cc_read_team_assets",
  CC_READ_INTERNAL_USER = "cc_read_internal_user",
}

enum G360_PERMISSIONS {
  G360_VIEW_PROFILE_CARD = "g360_view_profile_card",
  G360_SIGN_IN = "g360_sign_in",
  G360_VIEW_PROFILES = "g360_view_profiles",
  G360_VIEW_ACCOUNTS = "g360_view_accounts",
  G360_VIEW_CUSTOMERS = "g360_view_customers",
  G360_VIEW_USERS = "g360_view_users",
  G360_DEACTIVATE_ASSETS = "g360_deactivate_assets",
}

enum FB360_PERMISSIONS {
  FB360_LOGIN = "fb360_login",
  FB360_PROFILE_READ = "fb360_profile_read",
  FB360_PROFILE_ADMIN_READ = "fb360_profile_admin_read",
  FB360_PROFILE_FRONT_READ = "fb360_profile_front_read",
  FB360_PROFILE_TEAM_READ = "fb360_profile_team_read",
  FB360_ADACCOUNT_READ = "fb360_adaccount_read",
  FB360_BM_READ = "fb360_bm_read",
  FB360_PROFILE_MANAGE = "fb360_profile_manage",
  FB360_ADACCOUNT_ADMIN_READ = "fb360_adaccount_admin_read",
  FB360_ADACCOUNT_FRONT_READ = "fb360_adaccount_front_read",
  FB360_ADACCOUNT_TEAM_READ = "fb360_adaccount_team_read",
  FB360_ADACCOUNT_UPDATE = "fb360_adaccount_update",
  FB360_ADACCOUNT_DELETE = "fb360_adaccount_delete",
  FB360_ADACCOUNT_ADMIN_DELETE = "fb360_adaccount_admin_delete",
  FB360_ADACCOUNT_FRONT_DELETE = "fb360_adaccount_front_delete",
  FB360_ADACCOUNT_TEAM_DELETE = "fb360_adaccount_team_delete",
  FB360_BM_ADMIN_READ = "fb360_bm_admin_read",
  FB360_BM_FRONT_READ = "fb360_bm_front_read",
  FB360_BM_TEAM_READ = "fb360_bm_team_read",
  FB360_USER_ADMIN_READ = "fb360_user_admin_read",
  FB360_USER_FRONT_READ = "fb360_user_front_read",
  FB360_USER_TEAM_READ = "fb360_user_team_read",
  FB360_PROFILE_DELETE = "fb360_profile_delete",
}

enum T360_PERMISSIONS {
  T360_MANAGE_ADACCOUNT = "t360_manage_adaccount",
  T360_READ_ADACCOUNT = "t360_read_adaccount",
  T360_READ_PROFILE = "t360_read_profile",
  T360_MANAGE_PROFILE = "t360_manage_profile",
  T360_READ_BC = "t360_read_bc",
  T360_READ_IDENTITY = "t360_read_identity",
  T360_MANAGE_IDENTITY = "t360_manage_identity",
  T360_READ_LOGIN_URL = "t360_read_login_url",
  T360_PROFILE_AUTH = "t360_profile_auth",
  T360_DISCONNECT_ADACCOUNT = "t360_disconnect_adaccount",
  T360_DISCONNECT_PROFILE = "t360_disconnect_profile",
  T360_READ_ASSETUSER = "t360_read_assetuser",
}

enum NATIVE_360_PERMISSIONS {
  N360_INVITE_NETWORKS = "n360_invite_networks",
  N360_INVITE_ACCOUNTS = "n360_invite_accounts",
  N360_VIEW_ACCOUNTS = "n360_view_accounts",
  N360_VIEW_NETWORKS = "n360_view_networks",
  N360_VIEW_USERS = "n360_view_users",
  N360_DEACTIVATE_ACCOUNTS = "n360_deactivate_accounts",
  N360_DEACTIVATE_NETWORKS = "n360_deactivate_networks",
  N360_DEACTIVATE_USERS = "n360_deactivate_users",
  N360_DEACTIVATE_BENEATH_FRONT_ACCOUNTS = "n360_deactivate_beneath_front_accounts",
  N360_DEACTIVATE_BENEATH_FRONT_NETWORKS = "n360_deactivate_beneath_front_networks",
  N360_DEACTIVATE_BENEATH_FRONT_USERS = "n360_deactivate_beneath_front_users",
  N360_DEACTIVATE_BENEATH_TEAM_ACCOUNTS = "n360_deactivate_beneath_team_accounts",
  N360_DEACTIVATE_BENEATH_TEAM_NETWORKS = "n360_deactivate_beneath_team_networks",
  N360_DEACTIVATE_BENEATH_TEAM_USERS = "n360_deactivate_beneath_team_users",
}

enum BIGO_PERMISSIONS {
  BIGO_INVITE_ORG = "bigo_invite_org",
  BIGO_INVITE_ACCOUNTS = "bigo_invite_accounts", // Permission to invite accounts
  BIGO_VIEW_ACCOUNTS = "bigo_view_accounts", // Permission to view accounts
  BIGO_VIEW_ORG = "bigo_view_org", // Permission to view networks
  BIGO_VIEW_USERS = "bigo_view_users", // Permission to view users
  BIGO_DEACTIVATE_ACCOUNTS = "bigo_deactivate_accounts", // Permission to deactivate accounts
  BIGO_DEACTIVATE_ORG = "bigo_deactivate_org", // Permission to deactivate networks
  BIGO_DEACTIVATE_USERS = "bigo_deactivate_users", // Permission to deactivate users
  BIGO_UPDATE_ASSET_BUDGET = "bigo_asset_update_budget", // Permission to update camapign budget
  BIGO_UPDATE_ASSET_STATUS = "bigo_asset_update_status",
  BIGO_UPDATE_ASSET_BID = "bigo_asset_update_bid",
}

enum NB360_PERMISSIONS {
  NB360_INVITE_ORG = "nb360_invite_org",
  NB360_INVITE_ACCOUNTS = "nb360_invite_accounts", // Permission to invite accounts
  NB360_VIEW_ACCOUNTS = "nb360_view_accounts", // Permission to view accounts
  NB360_VIEW_ORG = "nb360_view_org", // Permission to view networks
  NB360_VIEW_USERS = "nb360_view_users", // Permission to view users
  NB360_DEACTIVATE_ACCOUNTS = "nb360_deactivate_accounts", // Permission to deactivate accounts
  NB360_DEACTIVATE_ORG = "nb360_deactivate_org", // Permission to deactivate networks
  NB360_DEACTIVATE_USERS = "nb360_deactivate_users", // Permission to deactivate users
  NB360_UPDATE_ASSET_BUDGET = "nb360_asset_update_budget", // Permission to update camapign budget
  NB360_UPDATE_ASSET_STATUS = "nb360_asset_update_status",
  NB360_UPDATE_ASSET_BID = "nb360_asset_update_bid",
}

enum NEXUS_PERMISSIONS {
  RE_GET_RULES = "re_get_rules",
  RE_GET_ALL_RULES = "re_get_all_rules",
  RE_GET_AGENCY_RULES = "re_get_agency_rules",
  RE_GET_FRONT_RULES = "re_get_front_rules",
  RE_GET_TEAM_RULES = "re_get_team_rules",
  RE_CREATE_RULES = "re_create_rules",
}

const INTEGRATION_EXTERNAL = [
  G360_PERMISSIONS.G360_VIEW_PROFILES,
  G360_PERMISSIONS.G360_VIEW_ACCOUNTS,
  G360_PERMISSIONS.G360_VIEW_CUSTOMERS,
  FB360_PERMISSIONS.FB360_ADACCOUNT_READ,
  FB360_PERMISSIONS.FB360_BM_READ,
  FB360_PERMISSIONS.FB360_PROFILE_READ,
  T360_PERMISSIONS.T360_READ_ADACCOUNT,
  T360_PERMISSIONS.T360_READ_BC,
  T360_PERMISSIONS.T360_READ_PROFILE,
];

const DMS_PERMISSIONS = {
  DMS_MANAGE_ACCOUNTS: "dms_manage_accounts",
  DMS_READ_ACCOUNTS: "dms_read_accounts",
  DMS_MANAGE_DOMAIN: "dms_manage_domain",
  DMS_READ_DOMAIN: "dms_read_domain",
  DMS_MANAGE_DNS: "dms_manage_dns",
  DMS_READ_DNS: "dms_read_dns",
  DMS_MANAGE_TLDS: "dms_manage_tlds",
  DMS_READ_TLDS: "dms_read_tlds",
};

const S2S_PERMISSIONS = {
  S2S_MANAGE_PIXELS: "s2s_manage_pixels",
  S2S_READ_PIXELS: "s2s_read_pixels",
  S2S_MANAGE_BUSINESS_MANAGER: "s2s_manage_business_manager",
  S2S_READ_BUSINESS_MANAGER: "s2s_read_business_manager",
};

enum S2S_DOMAIN_STATUS_PERMISSIONS {
  S2S_MANAGE_DOMAIN_STATUS = "s2s_manage_domain_status",
  S2S_OWNER_READ_DOMAIN_STATUS = "s2s_owner_read_domain_status",
  S2S_AGENCYOWNER_READ_DOMAIN_STATUS = "s2s_agencyowner_read_domain_status",
  S2S_FRONTLEAD_READ_DOMAIN_STATUS = "s2s_frontlead_read_domain_status",
  S2S_TEAMLEAD_READ_DOMAIN_STATUS = "s2s_teamlead_read_domain_status",
  S2S_MEMBER_READ_DOMAIN_STATUS = "s2s_member_read_domain_status",
}

// role wise permission set
const roleAgencyOwner = {
  dms: Object.values(DMS_PERMISSIONS),
  s2s: Object.values(S2S_PERMISSIONS),
};
const roleAgencyAdmin = {
  dms: Object.values(DMS_PERMISSIONS),
  s2s: Object.values(S2S_PERMISSIONS),
};
const roleFrontLead = {
  dms: [
    DMS_PERMISSIONS.DMS_READ_ACCOUNTS,
    DMS_PERMISSIONS.DMS_READ_DOMAIN,
    DMS_PERMISSIONS.DMS_READ_DNS,
    DMS_PERMISSIONS.DMS_READ_TLDS,
    S2S_PERMISSIONS.S2S_READ_BUSINESS_MANAGER,
    S2S_PERMISSIONS.S2S_READ_PIXELS,
  ],
  s2s: [
    S2S_PERMISSIONS.S2S_READ_BUSINESS_MANAGER,
    S2S_PERMISSIONS.S2S_READ_PIXELS,
  ],
};

const roleTeamLead = {
  dms: [
    DMS_PERMISSIONS.DMS_READ_ACCOUNTS,
    DMS_PERMISSIONS.DMS_READ_DOMAIN,
    DMS_PERMISSIONS.DMS_READ_DNS,
    DMS_PERMISSIONS.DMS_READ_TLDS,
    S2S_PERMISSIONS.S2S_READ_BUSINESS_MANAGER,
    S2S_PERMISSIONS.S2S_READ_PIXELS,
  ],
  s2s: [
    S2S_PERMISSIONS.S2S_READ_BUSINESS_MANAGER,
    S2S_PERMISSIONS.S2S_READ_PIXELS,
  ],
};

const roleMediaBuyer = {
  dms: [
    DMS_PERMISSIONS.DMS_READ_ACCOUNTS,
    DMS_PERMISSIONS.DMS_READ_DOMAIN,
    DMS_PERMISSIONS.DMS_READ_DNS,
    DMS_PERMISSIONS.DMS_READ_TLDS,
    S2S_PERMISSIONS.S2S_READ_BUSINESS_MANAGER,
    S2S_PERMISSIONS.S2S_READ_PIXELS,
  ],
  s2s: [
    S2S_PERMISSIONS.S2S_READ_BUSINESS_MANAGER,
    S2S_PERMISSIONS.S2S_READ_PIXELS,
  ],
};

const FUNNEL_PERMISSIONS = {
  FUNNEL_VIEW: "fms_funnel_view",
  FUNNEL_VIEW_EXTERNAL: "fms_funnel_view_external",
  FUNNEL_CREATE: "fms_funnel_create",
  FUNNEL_UPDATE: "fms_funnel_update",
  FUNNEL_DELETE: "fms_funnel_delete",
  FUNNEL_VARIATION: "fms_funnel_variation",
  FUNNEL_PUBLISH: "fms_funnel_publish",
  FUNNEL_ARCHIVE: "fms_funnel_archive",
  FUNNEL_ASSIGN_DOMAIN: "fms_assign_domain",
};

const FUNNEL_ALL_PERMISSIONS = [
  FUNNEL_PERMISSIONS.FUNNEL_CREATE,
  FUNNEL_PERMISSIONS.FUNNEL_UPDATE,
  FUNNEL_PERMISSIONS.FUNNEL_VIEW,
  FUNNEL_PERMISSIONS.FUNNEL_DELETE,
  FUNNEL_PERMISSIONS.FUNNEL_VARIATION,
  FUNNEL_PERMISSIONS.FUNNEL_PUBLISH,
  FUNNEL_PERMISSIONS.FUNNEL_ARCHIVE,
];

enum LAUNCH_PERMISSIONS {
  LAUNCH_TARGETING_VIEW = "fl_targeting_view",
  LAUNCH_TARGETING_CREATE = "fl_targeting_create",
  LAUNCH_TARGETING_UPDATE = "fl_targeting_update",
  LAUNCH_TARGETING_DELETE = "fl_targeting_delete",
  LAUNCH_TARGETING_DUPLICATE = "fl_targeting_duplicate",
  LAUNCH_CREATE = "fl_launch_create",
  LAUNCH_DRAFT_CREATE = "fl_launch_draft_create",
  LAUNCH_LISTING_VIEW = "fl_launch_listing_view",
}

enum CREATIVE_LIBRARY_PERMISSIONS {
  CREATIVE_VIEW = "creative_view",
  CREATIVE_ADD = "creative_add",
  CREATIVE_EDIT = "creative_edit",
  CREATIVE_DELETE = "creative_delete",
}

const FUNNEL_CU_PERMISSIONS = [
  FUNNEL_PERMISSIONS.FUNNEL_CREATE,
  FUNNEL_PERMISSIONS.FUNNEL_UPDATE,
];

enum FUNNEL_ENGINE_CAMPAIGNS {
  FUNNEL_CAMPAIGNS_READ = "fe_read_ffcampaigns",
  FUNNEL_CAMPAIGNS_UPDATE = "fe_manage_ffcampaigns",
  FUNNEL_CAMPAIGNS_ARCHIVE = "fe_manage_archive",
}

enum FUNNEL_ENGINE_FUNNELTYPE {
  FUNNEL_FUNNELTYPE_UPDATE = "fe_manage_funnel_types",
  FUNNEL_FUNNELSUBTYPE_UPDATE = "fe_manage_funnel_sub_types",
  FUNNEL_FUNNELTYPE_READ = "fe_read_funnel_types",
}

enum FUNNEL_ENGINE_CLIENTCONFIGURATION {
  FUNNEL_REVENUESTREAMS_UPDATE = "fe_manage_revenue_streams",
  FUNNEL_VENDORS_UPDATE = "fe_manage_vendors",
  FUNNEL_VENDORSACCOUNT_UPDATE = "fe_manage_vendor_accounts",
  FUNNEL_DOMAINS_READ = "fe_read_domains",
  FUNNEL_DOMAINS_UPDATE = "fe_manage_domains",
  FUNNEL_ADVERTISERS_UPDATE = "fe_manage_advertisers",
  FUNNEL_REVENUECONFIGURATIONS_UPDATE = "fe_manage_revenue_configurations",
  FUNNEL_VENDORS_READ = "fe_read_vendors",
}

enum OPS_MANAGEMENT_PERMISSIONS {
  FB360_READ_ALL_BM = "fb360_read_all_bm",
  FB360_READ_ALL_ADACCOUNT = "fb360_read_all_adccount",
}

enum FUNNEL_ENGINE_ASSETS {
  FUNNEL_VERTICAL_UPDATE = "fe_manage_verticals",
  FUNNEL_VERTICAL_READ = "fe_read_verticals",
  FUNNEL_SUBVERTICAL_UPDATE = "fe_manage_sub_verticals",
  FUNNEL_SUBVERTICAL_READ = "fe_read_sub_verticals",
  FUNNEL_CATEGORY_READ = "fe_read_categories",
  FUNNEL_CATEGORY_UPDATE = "fe_manage_categories",
  FUNNEL_KEYWORD_UPDATE = "fe_manage_keywords",
  FUNNEL_KEYWORD_READ = "fe_read_keywords",
  FUNNEL_KEYWORDSET_READ = "fe_read_keywordsets",
  FUNNEL_KEYWORDSET_UPDATE = "fe_manage_keywordsets",
  FUNNEL_MARKETINGANGLES_READ = "fe_read_marketing_angles",
  FUNNEL_MARKETINGANGLES_UPDATE = "fe_manage_marketing_angles",
  FUNNEL_WEBSITE_UPDATE = "fe_manage_websites",
  FUNNEL_WEBSITE_READ = "fe_read_websites",
  FUNNEL_LAYOUT_UPDATE = "fe_manage_layouts",
  FUNNEL_LAYOUT_READ = "fe_read_layouts",
}

enum REPORTING_PERMISSIONS {
  VIEW_FUNNELS = "ur_view_funnel_reports",
  VIEW_PLATFORMS = "ur_view_trafficSource_reports",
  VIEW_FF_CAMPAIGNS = "ur_view_ffcampaign_reports",
  MANAGE_FUNNEL_REV_CONFIG = "ur_manage_funnel_rev_config",
  VIEW_CATEGORY = "ur_view_category_reports",
  VIEW_COUNTRY = "ur_view_country_reports",
  VIEW_DOMAIN = "ur_view_domain_reports",
  VIEW_KEYWORD = "ur_view_keyword_reports",
  VIEW_KEYWORDSET = "ur_view_keywordset_reports",
  VIEW_REV_CONFIG = "ur_view_rev_config_reports",
  VIEW_FLOW_REPORTS = "ur_view_flow_reports",
  VIEW_CREW_REPORTS = "ur_view_crew_reports",
  SHOW_REPORTS = "show_reports",
}

const FunnelEngineAssetsPermission = [
  FUNNEL_ENGINE_ASSETS.FUNNEL_CATEGORY_READ,
  FUNNEL_ENGINE_ASSETS.FUNNEL_KEYWORDSET_READ,
  FUNNEL_ENGINE_ASSETS.FUNNEL_KEYWORD_READ,
  FUNNEL_ENGINE_ASSETS.FUNNEL_LAYOUT_READ,
  FUNNEL_ENGINE_ASSETS.FUNNEL_MARKETINGANGLES_READ,
  FUNNEL_ENGINE_ASSETS.FUNNEL_SUBVERTICAL_READ,
  FUNNEL_ENGINE_ASSETS.FUNNEL_VERTICAL_READ,
  FUNNEL_ENGINE_ASSETS.FUNNEL_WEBSITE_READ,
];

const FunnelEngineOverallPermission = [
  FUNNEL_ENGINE_FUNNELTYPE.FUNNEL_FUNNELTYPE_READ,
  FUNNEL_ENGINE_CLIENTCONFIGURATION.FUNNEL_DOMAINS_READ,
  FUNNEL_ENGINE_CAMPAIGNS.FUNNEL_CAMPAIGNS_READ,
  ...FunnelEngineAssetsPermission,
];

enum TIKTOK_LAUNCH_PERMISSIONS {
  TARGETING_VIEW = "tl_targeting_view",
  TARGETING_CREATE = "tl_targeting_create",
  TARGETING_UPDATE = "tl_targeting_update",
  TARGETING_DELETE = "tl_targeting_delete",
  TARGETING_DUPLICATE = "tl_targeting_duplicate",
  LAUNCH_CREATE = "tl_launch_create",
  LAUNCH_DRAFT_CREATE = "tl_launch_draft_create",
  LAUNCH_LISTING_VIEW = "tl_launch_listing_view",
}

enum CPS_PERMISSIONS {
  // Admin permissions
  ADMIN_EDIT_CONFIGS = "cps_admin_edit_configs",
  ADMIN_READ_CONFIGS = "cps_admin_read_configs",
  ADMIN_EDIT_FLOW = "cps_admin_edit_flow",
  ADMIN_READ_FLOW = "cps_admin_read_flow",

  // Front permissions
  FRONT_EDIT_CONFIGS = "cps_front_edit_configs",
  FRONT_READ_CONFIGS = "cps_front_read_configs",
  FRONT_EDIT_FLOW = "cps_front_edit_flow",
  FRONT_READ_FLOW = "cps_front_read_flow",

  // Team permissions
  TEAM_EDIT_CONFIGS = "cps_team_edit_configs",
  TEAM_READ_CONFIGS = "cps_team_read_configs",
  TEAM_EDIT_FLOW = "cps_team_edit_flow",
  TEAM_READ_FLOW = "cps_team_read_flow",

  // Member permissions
  MEMBER_EDIT_CONFIGS = "cps_member_edit_configs",
  MEMBER_READ_CONFIGS = "cps_member_read_configs",
  MEMBER_EDIT_FLOW = "cps_member_edit_flow",
  MEMBER_READ_FLOW = "cps_member_read_flow",
}

enum PERFORMANCE_PERMISSIONS {
  PF_READ_OWNER_ACHIEVED = "pf_read_owner_achived",
  PF_READ_AGENCYOWNER_ACHIEVED = "pf_read_agencyowner_achieved",
  PF_READ_AGENCYOWNER_PROMISE = "pf_read_agencyowner_promise",
  PF_MANAGE_AGENCYOWNER_PROMISE = "pf_manage_agencyowner_promise",
  PF_MANAGE_AGENCYOWNER_ACHIEVED = "pf_manage_agencyowner_achieved",
  PF_READ_FRONT_ACHIEVED = "pf_read_front_achieved",
  PF_READ_FRONT_PROMISE = "pf_read_front_promise",
  PF_MANAGE_FRONT_PROMISE = "pf_manage_front_promise",
  PF_MANAGE_FRONT_ACHIEVED = "pf_manage_front_achieved",
  PF_READ_TEAM_PROMISE = "pf_read_team_promise",
  PF_READ_TEAM_ACHIEVED = "pf_read_team_achieved",
  PF_MANAGE_TEAM_PROMISE = "pf_manage_team_promise",
  PF_MANAGE_TEAM_ACHIEVED = "pf_manage_team_achieved",
  PF_READ_MEMBER_PROMISE = "pf_read_member_promise",
  PF_READ_MEMBER_ACHIEVED = "pf_read_member_achieved",
  PF_MANAGE_MEMBER_ACHIEVED = "pf_manage_member_achieved",
  PF_MANAGE_MEMBER_PROMISE = "pf_manage_member_promise",
}

enum ASSET_MANAGEMENT_PERMISSIONS {
  FB360_ASSET_ADACCOUNT_READ = "fb360_asset_adaccount_read",
  FB360_VERTICAL_VENDOR_UPSERT = "fb360_vertical_vendor_upsert",
  FB360_ASSET_ADACCOUNT_ADMIN_READ = "fb360_asset_adaccount_admin_read",
  FB360_VERTICAL_VENDOR_ADMIN_UPSERT = "fb360_vertical_vendor_admin_upsert",
  FB360_ASSET_ADACCOUNT_FRONT_READ = "fb360_asset_adaccount_front_read",
  FB360_VERTICAL_VENDOR_FRONT_UPSERT = "fb360_vertical_vendor_front_upsert",
  T360_UPSERT_VENDOR_VERTICAL_TO_ACCOUNT = "t360_upsert_vendor_vertical_to_account",
  T360_UPSERT_VENDOR_TO_ACCOUNTS = "t360_upsert_vendor_to_accounts",
  T360_READ_ASSET_ADACCOUNTS = "t360_read_asset_adaccounts",

  G360_ASSET_ADACCOUNT_UPSERT = "g360_asset_adaccount_upsert",
  G360_ASSET_ADACCOUNT_READ = "g360_asset_adaccount_read",

  G360_ASSET_ADACCOUNT_ADMIN_READ = "g360_asset_adaccount_admin_read",
  G360_ASSET_ADACCOUNT_FRONT_READ = "g360_asset_adaccount_front_read",

  G360_ASSET_ADACCOUNT_ADMIN_UPSERT = "g360_asset_adaccount_admin_upsert",
  G360_ASSET_ADACCOUNT_FRONT_UPSERT = "g360_asset_adaccount_front_upsert",
  G360_ASSET_ADACCOUNT_CUSTOM_ROLE_READ = "g360_asset_adaccount_custom_role_read",
}

enum LANDING_PAGE_BUILDER_PERMISSIONS {
  // Admin permissions
  LP_BUILDER_ADMIN_EDIT_TEMPLATE = "lp_builder_admin_edit_template",
  LP_BUILDER_ADMIN_READ_TEMPLATE = "lp_builder_admin_read_template",
  LP_BUILDER_ADMIN_EDIT_LP = "lp_builder_admin_edit_lp",
  LP_BUILDER_ADMIN_READ_LP = "lp_builder_admin_read_lp",

  // Front permissions
  LP_BUILDER_FRONT_EDIT_TEMPLATE = "lp_builder_front_edit_template",
  LP_BUILDER_FRONT_READ_TEMPLATE = "lp_builder_front_read_template",
  LP_BUILDER_FRONT_EDIT_LP = "lp_builder_front_edit_lp",
  LP_BUILDER_FRONT_READ_LP = "lp_builder_front_read_lp",

  // Team permissions
  LP_BUILDER_TEAM_EDIT_TEMPLATE = "lp_builder_team_edit_template",
  LP_BUILDER_TEAM_READ_TEMPLATE = "lp_builder_team_read_template",
  LP_BUILDER_TEAM_EDIT_LP = "lp_builder_team_edit_lp",
  LP_BUILDER_TEAM_READ_LP = "lp_builder_team_read_lp",

  // Member permissions
  LP_BUILDER_MEMBER_EDIT_TEMPLATE = "lp_builder_member_edit_template",
  LP_BUILDER_MEMBER_READ_TEMPLATE = "lp_builder_member_read_template",
  LP_BUILDER_MEMBER_EDIT_LP = "lp_builder_member_edit_lp",
  LP_BUILDER_MEMBER_READ_LP = "lp_builder_member_read_lp",
}

export const LANDING_PAGE_BUILDER_READ_PERMISSIONS = [
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_ADMIN_READ_TEMPLATE,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_ADMIN_READ_LP,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_FRONT_READ_TEMPLATE,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_FRONT_READ_LP,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_TEAM_READ_TEMPLATE,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_TEAM_READ_LP,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_MEMBER_READ_TEMPLATE,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_MEMBER_READ_LP,
];

export const LANDING_PAGE_BUILDER_EDIT_PERMISSIONS = [
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_ADMIN_EDIT_TEMPLATE,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_ADMIN_EDIT_LP,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_FRONT_EDIT_TEMPLATE,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_FRONT_EDIT_LP,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_TEAM_EDIT_TEMPLATE,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_TEAM_EDIT_LP,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_MEMBER_EDIT_TEMPLATE,
  LANDING_PAGE_BUILDER_PERMISSIONS.LP_BUILDER_MEMBER_EDIT_LP,
];

/// To only show routes based on permissions
enum SHOW_ROUTES_PERMISSIONS {
  SHOW_DASHBOARD = "show_dashboard",
  SHOW_REPORTS = "show_reports",
  SHOW_LEADGEN_REPORTS = "show_leadgen_reports",
  SHOW_AMALFA_REPORTS = "show_amalfa_reports",
  SHOW_FUNNEL_ENGINE = "show_funnel_engine",
  SHOW_INTEGRATIONS = "show_integrations",
  SHOW_PLAYGROUND = "show_playground",
  SHOW_SPYDER = "show_spyder",
  SHOW_SCOREBOARD = "show_scoreboard",
  SHOW_FMS = "show_fms",
  SHOW_LAUNCH = "show_launch",
  SHOW_CREATIVE_LIBRARY = "show_creative_library",
  SHOW_TOOLS = "show_tools",
  SHOW_OPS_MANAGEMENT = "show_ops_management",
  SHOW_CREW_CONTROL = "show_crew_control",
  SHOW_DOWNLOAD_APP = "show_download_app",
  SHOW_CPS = "show_cps",
  SHOW_NEXUS = "show_nexus",
  SHOW_LP_BUILDER = "show_lp_builder",
}

enum BUSINESS_LOGOS_PERMISSIONS {
  PG_FUNCTIONS_VIEW = "pg_functions_view",
  PG_VIEW_AGENCY_FUNCTIONS = "pg_view_agency_functions",
  PG_VIEW_FRONT_FUNCTIONS = "pg_view_front_functions",
  PG_VIEW_TEAM_FUNCTIONS = "pg_view_team_functions",
  PG_VIEW_USER_FUNCTIONS = "pg_view_user_functions",
  PG_FUNCTIONS_CREATE = "pg_function_create",
  PG_FUNCTIONS_UPDATE = "pg_function_update",
  PG_FUNCTIONS_DELETE = "pg_function_delete",
}

enum MAXIMIZER_PERMISSIONS {
  MX_READ_OWNER_MAXIMIZER_REPORTS = "mx_read_owner_maximizer_reports",
  MX_READ_AGENCYOWNER_MAXIMIZER_REPORTS = "mx_read_agencyowner_maximizer_reports",
  MX_READ_TEAMLEAD_MAXIMIZER_REPORTS = "mx_read_teamlead_maximizer_reports",
  MX_READ_FRONTLEAD_MAXIMIZER_REPORTS = "mx_read_frontlead_maximizer_reports",
}

enum MAXIMIZER_LAUNCH_PERMISSIONS {
  MX_LAUNCH_READ_OWNER_MAXIMIZER_APIKEY = "mx_read_owner_maximizer_apikey",
  MX_LAUNCH_READ_AGENCYOWNER_MAXIMIZER_APIKEY = "mx_read_agencyowner_maximizer_apikey",
  MX_LAUNCH_READ_TEAMLEAD_MAXIMIZER_APIKEY = "mx_read_teamlead_maximizer_apikey",
  MX_LAUNCH_READ_FRONTLEAD_MAXIMIZER_APIKEY = "mx_read_frontlead_maximizer_apikey",
  MX_LAUNCH_READ_MEMBER_MAXIMIZER_APIKEY = "mx_read_member_maximizer_apikey",
}

enum AD_GENESIS_PERMISSIONS {
  // AG_CONFIG_VIEW = "ag_config_view",
  AG_PREDICTIONS_LIST = "ag_predictions_list",
  AG_IMAGE_GENERATION_CREATE = "ag_image_generation_create",
  AG_IMAGE_GENERATION_BULK_CREATE = "ag_image_generation_bulk_create",
  AG_CREATIVE_ANALYSIS_CREATE = "ag_creative_analysis_create",
  AG_SCRIPT_GENERATION_CREATE = "ag_script_generation_create",
}

export {
  CREW_CONTROL_PERMISSIONS,
  G360_PERMISSIONS,
  FB360_PERMISSIONS,
  T360_PERMISSIONS,
  NATIVE_360_PERMISSIONS,
  INTEGRATION_EXTERNAL,
  LAUNCH_PERMISSIONS,
  DMS_PERMISSIONS,
  S2S_PERMISSIONS,
  roleAgencyOwner,
  roleAgencyAdmin,
  roleFrontLead,
  roleTeamLead,
  roleMediaBuyer,
  FUNNEL_PERMISSIONS,
  FUNNEL_ALL_PERMISSIONS,
  FUNNEL_CU_PERMISSIONS,
  CREATIVE_LIBRARY_PERMISSIONS,
  FUNNEL_ENGINE_CAMPAIGNS,
  FUNNEL_ENGINE_FUNNELTYPE,
  FUNNEL_ENGINE_CLIENTCONFIGURATION,
  FUNNEL_ENGINE_ASSETS,
  REPORTING_PERMISSIONS,
  FunnelEngineAssetsPermission,
  FunnelEngineOverallPermission,
  NEXUS_PERMISSIONS,
  BIGO_PERMISSIONS,
  NB360_PERMISSIONS,
  MAXIMIZER_PERMISSIONS,
  MAXIMIZER_LAUNCH_PERMISSIONS,
  // Tiktok permissions
  TIKTOK_LAUNCH_PERMISSIONS,
  OPS_MANAGEMENT_PERMISSIONS,
  CPS_PERMISSIONS,
  PERFORMANCE_PERMISSIONS,
  ASSET_MANAGEMENT_PERMISSIONS,
  SHOW_ROUTES_PERMISSIONS,
  LANDING_PAGE_BUILDER_PERMISSIONS,
  BUSINESS_LOGOS_PERMISSIONS,
  AD_GENESIS_PERMISSIONS,
  S2S_DOMAIN_STATUS_PERMISSIONS,
};
