/* =====================================================================
   Feature Flags Configuration
   NICRG Enterprise Platform
===================================================================== */

export const FEATURE_FLAGS = Object.freeze({

  ai: {

    enabled: true,

    recommendations: true,

    executiveInsights: true

  },

  dashboards: {

    executiveDashboard: true,

    analyticsDashboard: true

  },

  integrations: {

    api: true,

    webhooks: true

  },

  platform: {

    auditLogging: true,

    notifications: true,

    globalSearch: true

  },

  experimental: {

    enabled: false

  }

});