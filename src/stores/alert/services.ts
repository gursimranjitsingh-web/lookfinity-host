import { TAlert } from "./types";
import {
  addAlert,
  addMessageAlert,
  deleteAlert,
} from "./slices";
import { AppDispatch } from "../store";

export const pushAlertMessage =
  (payload: TAlert, time?: number | null) => async (dispatch: AppDispatch) => {
    dispatch(addAlert(payload));
    setTimeout(() => dispatch(deleteAlert()), time ?? 5000);
  };

export const pushMessageAlert =
  (payload: TAlert) => (dispatch: AppDispatch) => {
    dispatch(addMessageAlert(payload));
  };
export default pushAlertMessage;


