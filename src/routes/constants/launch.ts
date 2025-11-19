import { FeTrafficSourceName } from "__generated__/graphql";

// common launch routes
export const launch = "launch";
export const targetingTemplates = "targeting-template";
export const baseTargetingTemplateRoute = `${launch}/${targetingTemplates}`;

// Bigo launch routes contants
export const bigoRoute = "Bigo";
export const bigoTargetingTemplateRoute = `${baseTargetingTemplateRoute}/${bigoRoute}`;

// Targeting template routes
export const enum LAUNCH_TARGETING_TEMPLATE_ROUTES {
  bigo = bigoTargetingTemplateRoute,
}

export const enum LAUNCH_ROUTES {
  LAUNCH_CONFIG_BASE = "launch-config",
  LAUNCH_CONFIG_FACEBOOK = LAUNCH_ROUTES.LAUNCH_CONFIG_BASE +
    FeTrafficSourceName.Facebook,
}
