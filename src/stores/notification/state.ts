import { SERVICE_KEYS } from "utils/constants";
import { INotificationState } from "./interfaces";

const initialState: INotificationState = {
  count: 0,
  serviceNotificationCount: {
    [SERVICE_KEYS.NEW_UPDATES]: {
      count: 0,
    },
  },
};

export default initialState;
