import { DEFAULT_SIDEBAR_OPEN, IS_DEFAULT_THEME_DARK } from "utils/constants";
import { IGeneralSettingState } from "./interfaces";

const initialState: IGeneralSettingState = {
  sidebarOpened: DEFAULT_SIDEBAR_OPEN,
  isDarkTheme: IS_DEFAULT_THEME_DARK,
};

export default initialState;
