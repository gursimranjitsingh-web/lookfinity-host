import { DEFAULT_TABLE_VALUE } from "utils/constants";
// import { TeamFunnelData } from "__generated__/graphql";
// import { ISelectedFunnelAssetData } from "stores/funnelTypeAndAssets/interfaces"; //TODO: Rajat will Add This
import {
  IFunnelSubTypeData,
  IInviteAgencyRequestData,
  IInviteAgencyResponseData,
  ISubFunnelId,
} from "./interfaces";

export interface IformatSelectOptionsData {
  value: string;
  label: string;
}

export const formatValue = <T = any, R = any>(value: T, fallbackValue?: R) =>
  value || fallbackValue || DEFAULT_TABLE_VALUE;

export const formatValueLoosely = <T = any, R = any>(
  value: T,
  fallbackValue?: R,
) => value ?? fallbackValue ?? DEFAULT_TABLE_VALUE;

export const formatStringToCapitalise = (inputString: string): string => {
  // Split the string by underscore and map over the words
  const words =
    inputString &&
    inputString?.split("_")?.map(
      (word: string) =>
        // Capitalize the first letter of each word and make the rest lowercase
        `${word?.charAt(0)?.toUpperCase()}${word?.slice(1)?.toLowerCase()}`,
    );
  // Join the words with a space between them
  return words ? words?.join(" ") : "";
};

export const formatSelectOptionsData = (
  data: any[],
  isAll: boolean = false,
): IformatSelectOptionsData[] | [] => {
  // Check if the data array has a length greater than 0
  if (data && data.length > 0) {
    // Map each item in the data array to the desired format
    const formattedData = data.map((item: any) => ({
      // eslint-disable-next-line no-nested-ternary
      value: item.id
        ? item.id.toString()
        : item.platformId
        ? item.platformId.toString()
        : "", // Assuming id is of type number, convert it to string
      // eslint-disable-next-line no-nested-ternary
      label: item.displayName
        ? item.displayName.toString()
        : // eslint-disable-next-line no-nested-ternary
        item.name
        ? item.name.toString()
        : // eslint-disable-next-line no-nested-ternary
        item.title
        ? item.title.toString()
        : "", // Assuming name is of type string
    }));

    // If isAll is true, add the "All" option at the top
    if (isAll) {
      return [{ value: "all", label: "All" }, ...formattedData];
    }

    return formattedData;
  }
  // If the data array is empty or undefined, return an empty array
  return [];
};

export const formatSelectOptionsWithValueAsLabelData = (
  data: any[],
): IformatSelectOptionsData[] | [] => {
  // Check if the data array has a length greater than 0
  if (data && data.length > 0) {
    // Map each item in the data array to the desired format
    const formattedData = data.map((item: any) => ({
      value: item.name || "",
      label:
        (item.displayName && item.displayName.toString()) ||
        (item.name && item.name.toString()) ||
        "",
    }));
    return formattedData;
  }
  // If the data array is empty or undefined, return an empty array
  return [];
};

export const formatSelectOptionsWithValueAsLabelDataForNexus = (
  data: any[],
): IformatSelectOptionsData[] | [] => {
  // Check if the data array has a length greater than 0
  if (data && data.length > 0) {
    // Map each item in the data array to the desired format
    const formattedData = data.map((item: any) => ({
      value: item.name?.toUpperCase() ?? "",
      label: (item.name && item.name.toString()) ?? "",
    }));
    return formattedData;
  }
  // If the data array is empty or undefined, return an empty array
  return [];
};

export const formatInviteAgencyPayloadData = (
  request: IInviteAgencyRequestData,
  funnelTypeData: ISubFunnelId[],
  funnelSubTypeData: IFunnelSubTypeData[],
): IInviteAgencyResponseData => {
  // Filter and map funnel types based on the request data
  const selectedFunnelTypes = funnelTypeData.filter((funnelType) =>
    request.funnelTypes.includes(funnelType.id),
  );

  // Filter and map sub funnel types based on the request data
  const selectedSubFunnelTypes = funnelSubTypeData
    .filter((subFunnelType) =>
      request.funnelTypes.includes(subFunnelType.funnelTypeId),
    )
    .map((subFunnelType) => ({
      funnelTypeId: subFunnelType.funnelTypeId,
      subFunnelIds: subFunnelType.subFunnelIds.filter((subFunnelId) =>
        request.funnelSubTypes.includes(subFunnelId.id),
      ),
    }));

  const response: IInviteAgencyResponseData = {
    invitationLink: {
      agencyEmail: request.agencyEmail,
      funnelData: {
        funnelTypes: selectedFunnelTypes,
        subFunnelTypes: selectedSubFunnelTypes,
        platforms: request.platforms,
        categories: request.categories,
        websites: request.websites,
        funnels: request.articles,
      },
    },
  };

  return response;
};

//TODO: Rajat will Add This

// export const formatFunnelAssetDataForApi = (
//   funnelData: ISelectedFunnelAssetData[]
// ): TeamFunnelData[] =>
//   (funnelData ?? []).map((e) => ({
//     funnelTypeId: e?.id ?? "",
//     assetData: (e?.funnelSubTypes ?? []).map((subType: any) => ({
//       funnelSubTypeId: subType?.id ?? "",
//       platforms: subType?.platforms ?? [],
//       categories: subType?.categories ?? [],
//       domains: subType?.domains ?? [],
//       funnels: subType?.funnels ?? [],
//     })),
//   }));

// // Function to extract search key-value pairs from URL string
export const extractSearchParams = (urlStr: string): Record<string, string> => {
  const params: Record<string, string> = {};
  const queryString = urlStr.split("?")[1]; // Get everything after the '?'
  if (queryString) {
    const keyValuePairs = queryString.split("&");
    keyValuePairs.forEach((pair) => {
      const [key, value] = pair.split("=");
      params[key] = decodeURIComponent(value);
    });
  }
  return params;
};
export const formatEnumToSelectOptions = (enumObject: any) =>
  Object.keys(enumObject).map((key) => ({
    value: enumObject[key],
    label: key
      .replace(/([a-z])([A-Z])/g, "$1 $2") // split camelCase
      .replace(/[_-]+/g, " ") // handle snake/kebab
      .replace(/\b\w/g, (c) => c.toUpperCase()), // Title Case
  }));

type UniqueKey<T> = keyof T;
export const filterDuplicatesByID = <T>(
  dataArray: T[],
  key: UniqueKey<T>,
): T[] => {
  const uniqueItems = new Map<T[UniqueKey<T>], T>();

  dataArray.forEach((item) => {
    const uniqueKey = item[key];
    if (uniqueKey !== undefined) {
      if (!uniqueItems.has(uniqueKey)) {
        uniqueItems.set(uniqueKey, item);
      }
    }
  });

  return Array.from(uniqueItems.values());
};

export function capitalizeFirst(text: string): string {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

export function formatEnumLabel(text: string): string {
  /**
   * Converts an enum-style string (e.g. "LINK_CLICKS") into a human-readable label (e.g. "Link Clicks").
   *
   * @param text - The enum value as a string (e.g. "LINK_CLICKS")
   * @returns A formatted string with proper casing and spacing (e.g. "Link Clicks")
   */

  if (!text) return "";
  return text
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export const parseKeywords = (raw?: string | string[]): string[] => {
  let str = "";

  if (typeof raw === "string") {
    str = raw;
  } else if (Array.isArray(raw)) {
    str = raw.join(",");
  }

  const parts = str
    .split(/[\n,]+/g)
    .map((s) => s.trim())
    .filter(Boolean);

  // optional: de-dupe
  return Array.from(new Set(parts));
};

export function validateKeywords(raw: any, expected = 6) {
  const parsed = parseKeywords(raw) || [];
  const isValid = parsed.length === 0 || parsed.length === expected;
  return {
    parsed,
    isValid,
    errorMessage: isValid
      ? undefined
      : `You must provide either 0 or exactly ${expected} keywords.`,
  };
}

// Helper to extract .value from array or single object, or return null
export function getValueArrayOrSingle(field: any): any {
  if (Array.isArray(field)) {
    return field.map((item: any) => item.value);
  }
  return field?.value ?? null;
}

export * from "./findKeyFromUnstructuredObject";
export * from "./stringFormat";
export * from "./objectFormat";
export * from "./currencyFormatter";
export * from "./date";
export * from "./getFieldEnum";
export * from "./numberParser";
export * from "./generateColorFromString";
