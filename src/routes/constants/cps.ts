export const ROUTE_PATH_CPS_BASE = "cps";
export const ROUTE_PATH_CPS_CONFIG = "config";
export const ROUTE_PATH_CPS_FLOW = "flow";

export enum CPS_ROUTES {
  BASE = `/${ROUTE_PATH_CPS_BASE}`,
  CONFIG = `/${ROUTE_PATH_CPS_BASE}/${ROUTE_PATH_CPS_CONFIG}`,
  FLOW = `/${ROUTE_PATH_CPS_BASE}/${ROUTE_PATH_CPS_FLOW}`,
}
