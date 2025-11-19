import { FeTrafficSourceName } from "__generated__/graphql";
import config, { ENVIRONMENT } from "config";

export enum BUSINESS_IDS {
  ARBITRAGE = "1",
  LEADGEN = "2",
  COST_PER_SALE = "3",
  VIDEO_SALES_LETTER = "4",
  LOOKFINITY = "5",
  AMALFA = "6",
  LOOKFINITY_DEFAULT = "7",
  FABFUNNEL = "8",
}

export enum SERVICE_TYPE {
  CREW_CONTROL = "crewControl",
  NEXUS = "nexus",
  PLAYGROUND = "playground",
  PG_ASSET_MANAGEMENT = "pgAssetManagement",
  SPYDER = "spyder",
  SCORECARD = "scoreCard",
}

export enum COLUMN_STATUS {
  ACTIVE = "Active",
  EXPIRED = "Expired",
  INACTIVE = "INACTIVE",
}

export enum TAG_COLORS {
  ERROR = "error",
  SUCCESS = "success",
  DEFAULT = "default",
  WARNING = "warning",
  PROCESSING = "processing",
}

// TODO: Priyansh will complate with enum export const PLATFORM_ID: Record<FeTrafficSourceName, string> = {
export const TrafficeSourceIDs: Record<FeTrafficSourceName, number> = {
  [FeTrafficSourceName.Facebook]: 1,
  [FeTrafficSourceName.Google]: 2,
  [FeTrafficSourceName.Tiktok]: 3,
  [FeTrafficSourceName.Taboola]: 4,
  [FeTrafficSourceName.Bigo]: 5,
  [FeTrafficSourceName.Newsbreak]: 6,
  [FeTrafficSourceName.Smartnews]: 7,
};

export enum SERVICE_KEYS {
  NEW_UPDATES = "new-updates",
}

export const SERVICE_IDs: Record<SERVICE_KEYS, string> =
  config.environment === ENVIRONMENT.STAGE // TODO: in future we can remove this condition and handle it from enum/backend side
    ? {
        [SERVICE_KEYS.NEW_UPDATES]: "11",
      }
    : {
        [SERVICE_KEYS.NEW_UPDATES]: "12",
      };
