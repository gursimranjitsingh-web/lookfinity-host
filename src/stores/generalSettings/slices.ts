import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import initialState from "./state";

const genSettingSlice = createSlice({
  name: "generalSettings",
  initialState,
  reducers: {
    toggleSidebarNav: (state, action: PayloadAction<boolean>) => ({
      ...state,
      sidebarOpened: action.payload,
    }),
    toogleTheme: (state, action: PayloadAction<boolean>) => ({
      ...state,
      isDarkTheme: action.payload,
    }),
  },
});

export const { toggleSidebarNav, toogleTheme } = genSettingSlice.actions;

export default genSettingSlice.reducer;
