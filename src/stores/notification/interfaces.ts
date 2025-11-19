import { SERVICE_KEYS } from "utils/constants";

export interface INotificationState {
  count: number;
  serviceNotificationCount: {
    [key in SERVICE_KEYS]: {
      count: number;
    };
  };
}
