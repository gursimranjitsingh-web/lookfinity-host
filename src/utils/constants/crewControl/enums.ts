import { IMAGE_URL } from "../images";

export enum CC_USER_PROFILE_DETAIL_KEYS {
  AGENCY = "agency",
  TEAM = "team",
  FRONT = "front",
  DEPARTMENT_KEY = "department",
}

export enum CC_USER_ROLES {
  FRONT_LEAD = "front_lead",
  TEAM_LEAD = "team_lead",
  MEDIA_BUYER = "media_buyer",
  AGENCY_OWNER = "agency_owner",
  AGENCY_ADMIN = "agency_admin",
  FF_OWNER = "owner",
  ADOPS_MANAGER = "adops_manager",
  CONTENT_MANAGER = "content_manager",
  ADOPS_TEAMLEAD = "adops_teamlead",
  CONTENT_TEAMLEAD = "content_teamlead",
  ADOPS_MEMBER = "adops_member",
  CONTENT_MEMBER = "content_member",
  ADMIN = "admin",
}

export enum CC_HEADER_TITLES {
  AGENCIES = "Agencies",
  FRONTS = "Fronts",
}

export enum CC_INVITE_MODAL_PARAMS {
  AGENCY = "Agency",
  MEMBER = "Member",
}

export const CC_INVITE_ACTIONS = {
  [CC_INVITE_MODAL_PARAMS.AGENCY]: {
    label: "agency",
  },
  [CC_INVITE_MODAL_PARAMS.MEMBER]: {
    label: "members",
  },
};

export enum CC_CREATE_PARAMS {
  FRONT = "Front",
  TEAM = "Team",
}

export const CC_CREATE_ACTIONS = {
  [CC_CREATE_PARAMS.FRONT]: {
    label: "front",
  },
  [CC_CREATE_PARAMS.TEAM]: {
    label: "team",
  },
};

export enum CC_ALL_STATUS {
  INVITED = "INVITED",
  ACTIVE = "ACTIVE",
  EXPIRED = "EXPIRED",
  INACTIVE = "INACTIVE",
  CANCELLED = "CANCELLED",
}

export enum CC_MODULE_TYPE {
  AGENCY = "Agency",
  AGENCY_CONFIG = "AgencyConfiguration",
  FRONT = "Front",
  FRONT_CONFIG = "FrontConfiguration",
  TEAM = "Team",
  TEAM_CONFIG = "TeamConfiguration",
  MEMBER = "Member",
  INTERNAL_TEAM = "INTERNAL_TEAM",
  INTERNAL_MEMBER = "INTERNAL_MEMBER",
  INTERNAL_ROLES_AND_PERMISSIONS = "INTERNAL_ROLES_AND_PERMISSIONS",
}

export enum CC_AGENCY_TABS {
  PLATFORMS = "platforms",
  FUNNELTYPES = "funnelTypes",
  FRONTS = "fronts",
  TEAMS = "teams",
  MEMBERS = "members",
}

export const CC_AGENCY_TAB_ACTIONS = {
  [CC_AGENCY_TABS.PLATFORMS]: {
    tabLabel: "Traffic sources",
  },
  [CC_AGENCY_TABS.FUNNELTYPES]: {
    tabLabel: "Funnel type & assets",
  },
  [CC_AGENCY_TABS.FRONTS]: {
    tabLabel: "Fronts",
  },
  [CC_AGENCY_TABS.TEAMS]: {
    tabLabel: "Teams",
  },
  [CC_AGENCY_TABS.MEMBERS]: {
    tabLabel: "Members",
  },
};

export enum CC_FRONT_TABS {
  FUNNELTYPES = "frontFunnelTypes",
  TEAMS = "frontTeams",
  MEMBERS = "frontMembers",
  CATEGORIES = "frontCategories",
  WEBSITES = "frontWebsites",
  FUNNELS = "frontFunnels",
}

export const CC_FRONT_TAB_ACTIONS = {
  [CC_FRONT_TABS.FUNNELTYPES]: {
    tabLabel: "Funnel types & Assets",
  },
  [CC_FRONT_TABS.TEAMS]: {
    tabLabel: "Teams",
  },
  [CC_FRONT_TABS.MEMBERS]: {
    tabLabel: "Members",
  },
  [CC_FRONT_TABS.CATEGORIES]: {
    tabLabel: "Category",
  },
  [CC_FRONT_TABS.WEBSITES]: {
    tabLabel: "Websites",
  },
  [CC_FRONT_TABS.FUNNELS]: {
    tabLabel: "Funnels",
  },
};

export enum CC_TEAM_TABS {
  FUNNELTYPES = "teamFunnelTypes",
  MEMBERS = "teamMembers",
  CATEGORIES = "teamCategories",
  WEBSITES = "teamWebsites",
  FUNNELS = "teamFunnels",
}

export const CC_TEAM_TAB_ACTIONS = {
  [CC_TEAM_TABS.FUNNELTYPES]: {
    tabLabel: "Funnel types & Assets",
  },
  [CC_TEAM_TABS.MEMBERS]: {
    tabLabel: "Members",
  },
  [CC_TEAM_TABS.CATEGORIES]: {
    tabLabel: "Category",
  },
  [CC_TEAM_TABS.WEBSITES]: {
    tabLabel: "Websites",
  },
  [CC_TEAM_TABS.FUNNELS]: {
    tabLabel: "Funnels",
  },
};

export enum CC_MEMBER_TABS {
  FUNNELTYPES = "memberFunnelTypes",
  CATEGORIES = "memberCategories",
  WEBSITES = "memberWebsites",
  FUNNELS = "memberFunnels",
}

export const CC_MEMBER_TAB_ACTIONS = {
  [CC_MEMBER_TABS.FUNNELTYPES]: {
    tabLabel: "Funnel types & Assets",
  },
  [CC_MEMBER_TABS.CATEGORIES]: {
    tabLabel: "Category",
  },
  [CC_MEMBER_TABS.WEBSITES]: {
    tabLabel: "Websites",
  },
  [CC_MEMBER_TABS.FUNNELS]: {
    tabLabel: "Funnels",
  },
};

export enum CC_AGENCY_CONFIGURATION_TABS {
  FUNNELTYPES = "agencyFunnelTypes",
  CATEGORIES = "categories",
  WEBSITES = "websites",
  FUNNELS = "funnels",
}

export const CC_AGENCY_CONFIG_TAB_ACTIONS = {
  [CC_AGENCY_CONFIGURATION_TABS.FUNNELTYPES]: {
    tabLabel: "Funnel types & Assets",
  },
  [CC_AGENCY_CONFIGURATION_TABS.CATEGORIES]: {
    tabLabel: "Category",
  },
  [CC_AGENCY_CONFIGURATION_TABS.WEBSITES]: {
    tabLabel: "Websites",
  },
  [CC_AGENCY_CONFIGURATION_TABS.FUNNELS]: {
    tabLabel: "Funnels",
  },
};

export enum CC_FRONT_CONFIGURATION_TABS {
  FUNNELTYPES = "frontConfigFunnelTypes",
  CATEGORIES = "frontConfigCategories",
  WEBSITES = "frontConfigWebsites",
  FUNNELS = "frontConfigFunnels",
}

export const CC_FRONT_CONFIG_TAB_ACTIONS = {
  [CC_FRONT_CONFIGURATION_TABS.FUNNELTYPES]: {
    tabLabel: "Funnel types & Assets",
  },
  [CC_FRONT_CONFIGURATION_TABS.CATEGORIES]: {
    tabLabel: "Category",
  },
  [CC_FRONT_CONFIGURATION_TABS.WEBSITES]: {
    tabLabel: "Websites",
  },
  [CC_FRONT_CONFIGURATION_TABS.FUNNELS]: {
    tabLabel: "Funnels",
  },
};

export enum CC_TEAM_CONFIGURATION_TABS {
  FUNNELTYPES = "teamtConfigFunnelTypes",
  CATEGORIES = "teamtConfigCategories",
  WEBSITES = "teamtConfigWebsites",
  FUNNELS = "teamtConfigFunnels",
}

export const CC_TEAM_CONFIG_TAB_ACTIONS = {
  [CC_TEAM_CONFIGURATION_TABS.FUNNELTYPES]: {
    tabLabel: "Funnel types & Assets",
  },
  [CC_TEAM_CONFIGURATION_TABS.CATEGORIES]: {
    tabLabel: "Category",
  },
  [CC_TEAM_CONFIGURATION_TABS.WEBSITES]: {
    tabLabel: "Websites",
  },
  [CC_TEAM_CONFIGURATION_TABS.FUNNELS]: {
    tabLabel: "Funnels",
  },
};

export enum CC_COLUMN_TITLE {
  WEBSITE = "Websites",
  CATEGORY = "Category",
  FUNNEL = "Funnels",
}

export enum CC_INTERNAL_TEAM_TABS {
  FUNNELTYPES = "internalTeamFunnelTypes",
  CATEGORIES = "internalTeamCategories",
  DOMAINS = "internalTeamDomains",
  MEMBERS = "internalTeamMembers",
}

export const CC_INTERNAL_TEAM_TAB_ACTIONS = {
  [CC_INTERNAL_TEAM_TABS.FUNNELTYPES]: {
    tabLabel: "Funnel types",
  },
  [CC_INTERNAL_TEAM_TABS.CATEGORIES]: {
    tabLabel: "Categories",
  },
  [CC_INTERNAL_TEAM_TABS.MEMBERS]: {
    tabLabel: "Members",
  },
  [CC_INTERNAL_TEAM_TABS.DOMAINS]: {
    tabLabel: "Websites",
  },
};

export enum CC_INTERNAL_MEMBER_TABS {
  FUNNELTYPES = "internalMemberFunnelTypes",
  CATEGORIES = "internalMemberCategories",
  DOMAINS = "internalMemberDomains",
}

export const CC_INTERNAL_MEMBER_TAB_ACTIONS = {
  [CC_INTERNAL_MEMBER_TABS.FUNNELTYPES]: {
    tabLabel: "Funnel types",
  },
  [CC_INTERNAL_MEMBER_TABS.CATEGORIES]: {
    tabLabel: "Categories",
  },
  [CC_INTERNAL_MEMBER_TABS.DOMAINS]: {
    tabLabel: "Websites",
  },
};

export enum CC_INTERNAL_ROLES_AND_PERMISSIONS_TABS {
  SERVICE_AND_PERMISSIONS = "services_and_permissions",
  // MEMBERS = "rolesAndPermissionsMembers",
}

export const CC_INTERNAL_ROLES_AND_PERMISSIONS_TAB_ACTIONS = {
  [CC_INTERNAL_ROLES_AND_PERMISSIONS_TABS.SERVICE_AND_PERMISSIONS]: {
    tabLabel: "Services & permissions",
  },
  // [CC_INTERNAL_ROLES_AND_PERMISSIONS_TABS.MEMBERS]: {
  //   tabLabel: "Members",
  // },
};
export enum CC_INTERNAL_ROLES_AND_PERMISSIONS {
  CREATE_ROLES_AND_PERMISSIONS = "createRolesAndPermissions",
  UPDATE_ROLES_AND_PERMISSIONS = "updateRolesAndPermissions",
}

export enum CC_USER_INTERNAL_ROLE {
  ADOPS_MEMBER = "adops_member",
  ADOPS_MANAGER = "adops_manager",
  TEAM_LEAD = "team_lead",
  ADMIN = "admin",
  CONTENT_MEMBER = "content_member",
  CONTENT_MANAGER = "content_manager",
  OWNER = "owner",
}

export enum CC_INTERNAL_DEPARTMENT {
  ADOPS = "Adops",
  CONTENT = "Content",
}

export enum USER_OPERATION {
  CREATE = "Create",
  UPDATE = "Update",
  SAVE = "Save",
  DELETE = "Delete",
}

export enum AGENCY_TABS {
  PLATFORMS = "PLATFORMS",
  FUNNEL_ASSETS = "FUNNEL_ASSETS",
  FRONTS = "FRONTS",
  TEAMS = "TEAMS",
  MEMBERS = "MEMBERS",
}

export enum VIEW_AGENCY_TABS {
  PLATFORMS = "platforms",
  FUNNELTYPES = "funnelTypes",
  FRONTS = "fronts",
  TEAMS = "teams",
  MEMBERS = "members",
}

export enum CC_ALL_STATUS_LABEL {
  INVITED = "Invited",
  ACTIVE = "Active",
  EXPIRED = "Link expired",
  INACTIVE = "Inactive",
  CANCELLED = "Cancelled",
}

export const ccAllStatus = [
  { label: CC_ALL_STATUS_LABEL.ACTIVE, value: CC_ALL_STATUS.ACTIVE },
  { label: CC_ALL_STATUS_LABEL.INACTIVE, value: CC_ALL_STATUS.INACTIVE },
  { label: CC_ALL_STATUS_LABEL.INVITED, value: CC_ALL_STATUS.INVITED },
  { label: CC_ALL_STATUS_LABEL.EXPIRED, value: CC_ALL_STATUS.EXPIRED },
  { label: CC_ALL_STATUS_LABEL.CANCELLED, value: CC_ALL_STATUS.CANCELLED },
];

export const ccAllStatusWithColor = {
  [CC_ALL_STATUS.INVITED]: {
    label: CC_ALL_STATUS_LABEL.INVITED,
    color: "default",
  },
  [CC_ALL_STATUS.ACTIVE]: { label: CC_ALL_STATUS_LABEL.ACTIVE, color: "green" },
  [CC_ALL_STATUS.EXPIRED]: {
    label: CC_ALL_STATUS_LABEL.EXPIRED,
    color: "gold",
  },
  [CC_ALL_STATUS.INACTIVE]: {
    label: CC_ALL_STATUS_LABEL.INACTIVE,
    color: "default",
  },
  [CC_ALL_STATUS.CANCELLED]: {
    label: CC_ALL_STATUS_LABEL.CANCELLED,
    color: "default",
  },
};

export enum CC_ASSETS_TABS {
  AGENCIES = "AGENCIES",
  CREATE_FRONT = "CREATE_FRONT",
  UPDATE_FRONT = "UPDATE_FRONT",
  FRONT_CONFIGURATION = "FRONT_CONFIGURATION",
  CREATE_TEAM = "CREATE_TEAM",
  UPDATE_TEAM = "UPDATE_TEAM",
  TEAM_CONFIGURATION = "TEAM_CONFIGURATION",
  UPDATE_MEMBER = "UPDATE_MEMBER",
  AGENCY_CONFIGURATION = "AGENCY_CONFIGURATION",
}

export enum CC_ASSET_BTN_TYPE {
  IS_VIEW = "is_view",
  IS_EDIT = "is_edit",
}

export enum CC_ASSETS_INFO_TABS {
  CATEGORIES = "AssetInfoCategories",
  WEBSITES = "AssetInfoWebsites",
  FUNNELS = "AssetInfoFunnels",
}

export const CC_ASSETS_INFO_TAB_ACTIONS = {
  [CC_ASSETS_INFO_TABS.CATEGORIES]: {
    tabLabel: "Categories",
  },
  [CC_ASSETS_INFO_TABS.WEBSITES]: {
    tabLabel: "Websites",
  },
  [CC_ASSETS_INFO_TABS.FUNNELS]: {
    tabLabel: "Funnels",
  },
};
// export const memberStatusObj = {
//   [USER_STATUS.INVITED]: { label: "Invited", color: "default" },
//   [USER_STATUS.ACTIVE]: { label: "Active", color: "green" },
//   [USER_STATUS.EXPIRED]: { label: "Link expired", color: "gold" },
//   [USER_STATUS.INACTIVE]: { label: "Inactive", color: "default" },
//   [USER_STATUS.CANCELLED]: { label: "Cancelled", color: "default" },
// };

export type TAgencyAssets = {
  agencyId?: string;
  funnelData: {
    funnelTypeId: string;
    assetData: [
      {
        funnelSubTypeId: string;
        categories: string[];
        domains: string[];
        platforms: string[];
        funnels: string[];
      },
    ];
  };
};

export type TFrontAssets = {
  funnelType: string;
  assetData: [
    {
      funnelSubType: string;
      categories: string[];
      domains: string[];
      platforms: string[];
      funnels: string[];
    },
  ];
};

export type TTeamAssets = {
  teamId?: string;
  funnelData: {
    funnelTypeId: string;
    assetData: [
      {
        funnelSubTypeId: string;
        categories: string[];
        domains: string[];
        platforms: string[];
        funnels: string[];
      },
    ];
  };
};

export type TMemberAssets = {
  memberId?: string;
  funnelData: {
    funnelTypeId: string;
    assetData: [
      {
        funnelSubTypeId: string;
        categories: string[];
        platforms: string[];
        domains: string[];
        funnels: string[];
      },
    ];
  };
};

export type TMemberUpdateAssets = {
  ccUpdateUserConfigId: string;
  funnelData: {
    funnelType: string;
    assetData: [
      {
        funnelSubType: string;
        platforms: string[];
        categories: string[];
        domains: string[];
        funnels: string[];
      },
    ];
  };
};

export type TTeamUpdateAssets = {
  ccUpdateTeamConfigId: string;
  funnelData: {
    funnelType: string;
    assetData: [
      {
        funnelSubType: string;
        platforms: string[];
        categories: string[];
        domains: string[];
        funnels: string[];
      },
    ];
  };
};

export type TFrontUpdateAssets = {
  ccUpdateFrontConfigId: string;
  funnelData: {
    funnelType: string;
    assetData: [
      {
        funnelSubType: string;
        platforms: string[];
        categories: string[];
        domains: string[];
        funnels: string[];
      },
    ];
  };
};

export type TAgencyUpdateAssets = {
  ccUpdateAgencyConfigId: string;
  funnelData: {
    funnelType: string;
    assetData: [
      {
        funnelSubType: string;
        platforms: string[];
        categories: string[];
        domains: string[];
        funnels: string[];
      },
    ];
  };
};

export type FunnelSubTypeAndAssetsDataProps = {
  name: string;
  id: string;
  platforms?: number[];
  isCategoryAll?: boolean;
  categoriesCount?: number;
  isDomainAll?: boolean;
  domainsCount?: number;
  isFunnelAll?: boolean;
  funnelsCount?: number;
};

export type TDeleteAssets = {
  id: string;
  funnelTypeId?: string;
  funnelSubTypeId?: string;
};

export const USER_DEACTIVATE_INFO_MESSAGE =
  "You selected a team lead to assign the role of Front lead to. Now you must select a member from their team to transfer the role and assets.";

const noUserScreenAgencyObj = {
  image: IMAGE_URL.AGENCY_NOT_FOUND_IMAGE,
  title: "Invite agency and start optimising",
  subTitle:
    "Welcome to Crew Control! This is where you oversee all users in your agency and manage their permissions. Invite new member to collaborate seamlessly.",
};

const noUserScreenFrontObj = {
  image: IMAGE_URL.FRONT_NOT_FOUND_IMAGE,
  title: "Start Creating Your Fronts",
  subTitle:
    "Welcome to Crew Control! This is where you oversee all fronts in your agency and manage their permissions. Create new front to collaborate seamlessly.",
};

const noUserScreenMemberObj = {
  image: IMAGE_URL.MEMBER_NOT_FOUND_IMAGE,
  title: "Invite members to Your Workspace",
  subTitle:
    "Welcome to Crew Control! This is where you oversee all users in your workspace and manage their permissions. Invite new member to collaborate seamlessly.",
};

const noUserScreenTeamObj = {
  image: IMAGE_URL.TEAM_NOT_FOUND_IMAGE,
  title: "Start Creating Your Team",
  subTitle:
    "Welcome to Crew Control! This is where you oversee all teams in your workspace and manage their permissions. Create new team to collaborate seamlessly.",
};

const noUserScreenInternalTeamObj = {
  image: IMAGE_URL.TEAM_NOT_FOUND_IMAGE,
  title: "Start Creating Your Team",
  subTitle:
    "Welcome to Crew Control! This is where you oversee all teams in Lookfinity and manage their permissions. Create new team to collaborate seamlessly.",
};

const noUserScreenAgencyPlatformObj = {
  image: IMAGE_URL.NO_DATA_IMAGE,
  title: "Assign Traffic sources to the agency",
  subTitle:
    "It looks like you haven’t assigned any Traffic source to Idea Clan yet. Assign the Traffic source to the Agency, so that you can assign Funnel types and assets to Idea Clan.",
};

const noUserScreenAgencyFunnelTypesAndAssetsObj = {
  image: IMAGE_URL.NO_DATA_IMAGE,
  title: "Assign Assets",
  subTitle:
    "It looks like you haven’t assigned any assets to Ideaclan yet. Select the assets and provide agency with the necessary resources to start collaborating effectively.",
};

const noUserScreenInternalMemberObj = {
  image: IMAGE_URL.MEMBER_NOT_FOUND_IMAGE,
  title: "Invite members to your agency",
  subTitle:
    "Welcome to Crew Control! This is where you oversee all users in your agency and manage their permissions. Invite new members to collaborate seamlessly.",
};

const noAssetsScreenAgencyConfigurationObj = {
  image: IMAGE_URL.AGENCY_CONFIGURATION_IMAGE,
  title: "Setting up assets for your agency",
  subTitle:
    "Hang tight! We're assigning your assets to ensure your agency is set up for success. This process might take a few moments.",
};
export {
  noUserScreenAgencyObj,
  noUserScreenFrontObj,
  noUserScreenMemberObj,
  noUserScreenTeamObj,
  noUserScreenAgencyPlatformObj,
  noUserScreenAgencyFunnelTypesAndAssetsObj,
  noUserScreenInternalMemberObj,
  noUserScreenInternalTeamObj,
  noAssetsScreenAgencyConfigurationObj,
};

export enum CC_LABELS {
  AGENCY = "Agency",
  FRONT = "Front",
  TEAM = "Team",
  DEPARTMENT_LABEL = "Department",
}

export const externalUserSection = {
  [CC_USER_ROLES.MEDIA_BUYER]: [
    { label: CC_LABELS.AGENCY, key: CC_USER_PROFILE_DETAIL_KEYS.AGENCY },
    { label: CC_LABELS.FRONT, key: CC_USER_PROFILE_DETAIL_KEYS.FRONT },
    { label: CC_LABELS.TEAM, key: CC_USER_PROFILE_DETAIL_KEYS.TEAM },
  ],
  [CC_USER_ROLES.TEAM_LEAD]: [
    { label: CC_LABELS.AGENCY, key: CC_USER_PROFILE_DETAIL_KEYS.AGENCY },
    { label: CC_LABELS.FRONT, key: CC_USER_PROFILE_DETAIL_KEYS.FRONT },
    { label: CC_LABELS.TEAM, key: CC_USER_PROFILE_DETAIL_KEYS.TEAM },
  ],
  [CC_USER_ROLES.FRONT_LEAD]: [
    { label: CC_LABELS.AGENCY, key: CC_USER_PROFILE_DETAIL_KEYS.AGENCY },
    { label: CC_LABELS.FRONT, key: CC_USER_PROFILE_DETAIL_KEYS.FRONT },
  ],
  [CC_USER_ROLES.AGENCY_OWNER]: [
    { label: CC_LABELS.AGENCY, key: CC_USER_PROFILE_DETAIL_KEYS.AGENCY },
  ],
  [CC_USER_ROLES.AGENCY_ADMIN]: [
    { label: CC_LABELS.AGENCY, key: CC_USER_PROFILE_DETAIL_KEYS.AGENCY },
  ],
};

export const internalUserSection = {
  [CC_USER_ROLES.ADOPS_MANAGER]: [
    {
      label: CC_LABELS.DEPARTMENT_LABEL,
      key: CC_USER_PROFILE_DETAIL_KEYS.DEPARTMENT_KEY,
    },
  ],
  [CC_USER_ROLES.CONTENT_MANAGER]: [
    {
      label: CC_LABELS.DEPARTMENT_LABEL,
      key: CC_USER_PROFILE_DETAIL_KEYS.DEPARTMENT_KEY,
    },
  ],
  [CC_USER_ROLES.TEAM_LEAD]: [
    {
      label: CC_LABELS.DEPARTMENT_LABEL,
      key: CC_USER_PROFILE_DETAIL_KEYS.DEPARTMENT_KEY,
    },
    { label: CC_LABELS.TEAM, key: CC_USER_PROFILE_DETAIL_KEYS.TEAM },
  ],
  [CC_USER_ROLES.ADOPS_MEMBER]: [
    {
      label: CC_LABELS.DEPARTMENT_LABEL,
      key: CC_USER_PROFILE_DETAIL_KEYS.DEPARTMENT_KEY,
    },
    { label: CC_LABELS.TEAM, key: CC_USER_PROFILE_DETAIL_KEYS.TEAM },
  ],
  [CC_USER_ROLES.CONTENT_MEMBER]: [
    {
      label: CC_LABELS.DEPARTMENT_LABEL,
      key: CC_USER_PROFILE_DETAIL_KEYS.DEPARTMENT_KEY,
    },
    { label: CC_LABELS.TEAM, key: CC_USER_PROFILE_DETAIL_KEYS.TEAM },
  ],
};
