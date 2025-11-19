import { ReactNode } from "react";

type TAlertType = "error" | "success" | "info" | "warning";

export enum TAlertEnum {
  ERROR = "error",
  SUCCESS = "success",
  INFO = "info",
  WARNING = "warning",
}

export interface TAlert {
  type: TAlertType;
  code?: number;
  skip?: boolean;
  message: ReactNode;
  time?: number;
}

export interface TAlertState {
  alerts: TAlert | null;
  messageAlert: TAlert | null;
}
