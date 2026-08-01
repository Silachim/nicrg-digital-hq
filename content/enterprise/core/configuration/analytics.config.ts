/* =====================================================================
   Analytics Configuration
   NICRG Enterprise Platform
===================================================================== */

export const ANALYTICS_CONFIG = Object.freeze({

  dashboards: {

    autoRefresh: true,

    refreshIntervalSeconds: 300

  },

  reporting: {

    defaultReportingPeriodDays: 30,

    executiveReportingPeriodDays: 90,

    maximumExportRecords: 100000

  },

  caching: {

    enableCaching: true,

    cacheDurationSeconds: 300

  },

  charts: {

    enableAnimations: true,

    defaultHeight: 350

  }

});