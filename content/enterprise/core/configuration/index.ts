/* =====================================================================
   Enterprise Configuration Registry
   NICRG Enterprise Platform

   Description:
   Central export point and registry for all enterprise
   configuration modules.
===================================================================== */

export * from "./application.config";
export * from "./security.config";
export * from "./ai.config";
export * from "./analytics.config";
export * from "./storage.config";
export * from "./localization.config";
export * from "./notification.config";
export * from "./workflow.config";
export * from "./search.config";
export * from "./featureFlags.config";

import { APPLICATION_CONFIG } from "./application.config";
import { SECURITY_CONFIG } from "./security.config";
import { AI_CONFIG } from "./ai.config";
import { ANALYTICS_CONFIG } from "./analytics.config";
import { STORAGE_CONFIG } from "./storage.config";
import { LOCALIZATION_CONFIG } from "./localization.config";
import { NOTIFICATION_CONFIG } from "./notification.config";
import { WORKFLOW_CONFIG } from "./workflow.config";
import { SEARCH_CONFIG } from "./search.config";
import { FEATURE_FLAGS } from "./featureFlags.config";

export const CONFIG = Object.freeze({

  application: APPLICATION_CONFIG,

  security: SECURITY_CONFIG,

  ai: AI_CONFIG,

  analytics: ANALYTICS_CONFIG,

  storage: STORAGE_CONFIG,

  localization: LOCALIZATION_CONFIG,

  notifications: NOTIFICATION_CONFIG,

  workflow: WORKFLOW_CONFIG,

  search: SEARCH_CONFIG,

  featureFlags: FEATURE_FLAGS

});