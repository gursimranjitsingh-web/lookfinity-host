export enum ROUTE_PATH_REPORTS {
  BASE = "reports",
  Arbitrage = "arbitrage",
  Leadgen = "leadgen",
  Amalfa = "amalfa",
}

export const REPORT_ROUTES: Partial<Record<ROUTE_PATH_REPORTS, string>> = {
  [ROUTE_PATH_REPORTS.Arbitrage]: `/${ROUTE_PATH_REPORTS.BASE}/${ROUTE_PATH_REPORTS.Arbitrage}`,
  [ROUTE_PATH_REPORTS.Leadgen]: `/${ROUTE_PATH_REPORTS.BASE}/${ROUTE_PATH_REPORTS.Leadgen}`,
  [ROUTE_PATH_REPORTS.Amalfa]: `/${ROUTE_PATH_REPORTS.BASE}/${ROUTE_PATH_REPORTS.Amalfa}`,
};
