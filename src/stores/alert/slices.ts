import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import initialState from "./initialState";
import { TAlert } from "./types";

const alertSlice = createSlice({
  name: "alerts",
  initialState,
  reducers: {
    clearAll: (state) => ({
      ...state,
      alerts: null,
      messageAlert: null,
    }),
    addAlert: (state, action: PayloadAction<TAlert>) => ({
      ...state,
      alerts: action.payload,
    }),
    deleteAlert: (state) => ({
      ...state,
      alerts: null,
    }),
    addMessageAlert: (state, action: PayloadAction<TAlert>) => ({
      ...state,
      messageAlert: { ...action.payload },
    }),
    deleteMessageAlert: (state) => ({
      ...state,
      messageAlert: null,
    }),
  },
});
export const {
  clearAll,
  addAlert,
  deleteAlert,
  addMessageAlert,
  deleteMessageAlert,
} = alertSlice.actions;
export default alertSlice.reducer;
