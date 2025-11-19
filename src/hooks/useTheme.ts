import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "stores";
import { toogleTheme } from "stores/generalSettings";
import { COLOR_THEME } from "stores/generalSettings/types";
import store from "stores/store";

type useThemeReturn = [boolean, (checked: boolean) => void]; // Update the handler type to accept `boolean`

export const getTheme = () => {
  if (store) {
    const { generalSettings } = store?.getState();
    return generalSettings.isDarkTheme;
  }
  return true;
};

export const useTheme = (): useThemeReturn => {
  const dispatch = useAppDispatch();
  const isDarkTheme = useAppSelector(
    (state) => state?.generalSettings?.isDarkTheme,
  );

  const handleChange = (checked: boolean) => {
    dispatch(toogleTheme(checked));
  };

  useEffect(() => {
    const theme = isDarkTheme ? COLOR_THEME?.DARK : COLOR_THEME?.LIGHT;
    document.body.setAttribute("data-theme", theme);
  }, [isDarkTheme]);

  return [isDarkTheme, handleChange];
};
