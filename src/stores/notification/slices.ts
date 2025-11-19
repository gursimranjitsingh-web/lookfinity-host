import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import initialState from "./state";

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {
    saveNotificationCount: (
      state,
      action: PayloadAction<{
        count: number;
      }>,
    ) => ({
      ...state,
      count: action.payload.count,
    }),
    incrementNotificationCount: (state) => ({
      ...state,
      count: state.count + 1,
    }),
    decrementNotificationCount: (state) => ({
      ...state,
      count: state.count > 0 ? state.count - 1 : state.count,
    }),
    serviceWiseNotificationCount: (
      state,
      action: PayloadAction<{ count: number; serviceKey: string }>,
    ) => ({
      ...state,
      serviceNotificationCount: {
        ...state.serviceNotificationCount,
        [action.payload.serviceKey]: { count: action.payload.count },
      },
    }),
  },
});

export const {
  saveNotificationCount,
  incrementNotificationCount,
  decrementNotificationCount,
  serviceWiseNotificationCount,
} = notificationSlice.actions;
export default notificationSlice.reducer;
