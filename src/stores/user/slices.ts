import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { FeTrafficSourceName, Nomenclature } from "__generated__/graphql";
import initialState from "./initialState";
import { AssignedPlatform, CcMember, ExtendedUserSettings } from "./interfaces";

const userReducer = createSlice({
  name: "user",
  initialState,
  reducers: {
    saveMeData: (
      state,
      action: PayloadAction<
        CcMember & {
          userSettings: ExtendedUserSettings;
        }
      >,
    ) => {
      const permissionMapper = action.payload?.role?.permissions?.map(
        (it) => it?.name,
      );
      const meData = action.payload;
      return {
        ...state,
        meData: {
          ...action.payload,
          userPermissions: permissionMapper as Array<string>,
          userSettings: {
            ...(meData?.userSettings! ?? []),
            nomenclature: {
              ...(meData?.userSettings?.nomenclature! ?? []),
            },
          },
        },
        meDataLoading: false,
      };
    },
    saveAssignedPlatforms: (
      state,
      action: PayloadAction<AssignedPlatform[]>,
    ) => {
      const mapPlatforms = action.payload?.map((platform) => ({
        ...platform,
        type: platform.name?.toUpperCase() as FeTrafficSourceName,
      }));
      return {
        ...state,
        meData: {
          ...state.meData!,
          platforms: mapPlatforms,
        },
      };
    },
    clearMeData: (state) => ({ ...state, meData: null, manualLogout: true }),
    setManualLogout: (state, action: PayloadAction<boolean>) => ({
      ...state,
      manualLogout: action.payload,
    }),
    updateTimeZone: (state, action: PayloadAction<{ timeZone: string }>) => {
      const timeZone = action?.payload?.timeZone;
      const meData = state?.meData;

      if (!meData) return state;

      return {
        ...state,
        meData: {
          ...meData,
          userSettings: {
            ...meData?.userSettings!,
            settingOptions: {
              ...meData?.userSettings?.settingOptions,
              timeZone,
            },
          },
        },
      };
    },
    updateNomenclatureSettings: (
      state,
      action: PayloadAction<{ nomenclatureList: Nomenclature[] }>,
    ) => {
      const { nomenclatureList } = action.payload;
      const { meData } = state;
      if (!meData) return state;

      return {
        ...state,
        meData: {
          ...meData,
          userSettings: {
            ...(meData.userSettings! ?? []),
            nomenclature: {
              ...(meData?.userSettings?.nomenclature! ?? []),
              nomenclatureList,
            },
          },
        },
      };
    },
  },
});

export const {
  saveMeData,
  clearMeData,
  saveAssignedPlatforms,
  setManualLogout,
  updateTimeZone,
  updateNomenclatureSettings,
} = userReducer.actions;
export default userReducer.reducer;
