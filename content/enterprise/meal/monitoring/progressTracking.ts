/* =====================================================================
   Enterprise Progress Tracking
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Progress Tracking
===================================================================== */

export const progressTracking: T.ProgressTracking = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-progress-tracking",

  code: "NICRG-MEAL-PT-001",

  version: "1.0.0",

  badge: "Progress Tracking",

  title: "Enterprise Progress Tracking",

  description:
    "Enterprise framework for measuring implementation progress, achievement of planned results, schedule performance, organizational effectiveness, and institutional performance across all enterprise levels.",

  status: "Active",

  owner: "Enterprise MEAL Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Monthly",

  /* -----------------------------------------------------------------
     Progress Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "PT-001",

      code: "PROGRESS-001",

      title: "Sample Progress Record",

      description:
        "Illustrative progress tracking record.",

      organizationalLevel: "Enterprise",

      clusterId: "",

      departmentId: "",

      programmeId: "",

      projectId: "",

      grantId: "",

      initiativeId: "",

      strategicObjectiveId: "SO-001",

      milestoneIds: [

        "MS-001",

      ],

      indicatorIds: [

        "PI-001",

      ],

      baselineId: "BT-001",

      reportingDate: "",

      plannedProgress: 0,

      actualProgress: 0,

      scheduleVariance: 0,

      performanceVariance: 0,

      budgetUtilization: 0,

      overallStatus: "On Track",

      healthScore: 100,

      trend: "Stable",

      accomplishments: [],

      constraints: [],

      correctiveActions: [],

      nextSteps: [],

      responsibleOffice:
        "Enterprise MEAL Office",

      responsibleOfficer: "",

      executiveAttention: false,

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Overall Status
  ----------------------------------------------------------------- */

  statuses: [

    "On Track",

    "Slightly Behind",

    "Behind Schedule",

    "Critical",

    "Completed",

    "Cancelled",

  ],

  /* -----------------------------------------------------------------
     Trend Categories
  ----------------------------------------------------------------- */

  trends: [

    "Improving",

    "Stable",

    "Declining",

  ],

  /* -----------------------------------------------------------------
     Health Score
  ----------------------------------------------------------------- */

  healthScore: {

    excellent: 90,

    good: 75,

    moderate: 60,

    poor: 40,

    critical: 20,

  },

  /* -----------------------------------------------------------------
     Progress Metrics
  ----------------------------------------------------------------- */

  metrics: {

    implementationProgress: true,

    schedulePerformance: true,

    outputAchievement: true,

    outcomeAchievement: true,

    indicatorPerformance: true,

    budgetPerformance: true,

    milestoneCompletion: true,

    correctiveActionCompletion: true,

  },

  /* -----------------------------------------------------------------
     Forecasting
  ----------------------------------------------------------------- */

  forecasting: {

    completionForecast: true,

    scheduleForecast: true,

    targetAchievementForecast: true,

    budgetForecast: true,

    riskForecast: true,

    predictiveAnalyticsReady: true,

  },

  /* -----------------------------------------------------------------
     Executive Intelligence
  ----------------------------------------------------------------- */

  executiveIntelligence: {

    automaticAlerts: true,

    executiveEscalation: true,

    exceptionReporting: true,

    strategicPerformanceSummary: true,

    portfolioOverview: true,

    crossClusterComparison: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    strategicObjectives: true,

    performanceIndicators: true,

    indicatorRegistry: true,

    baselinesAndTargets: true,

    milestones: true,

    activityMonitoring: true,

    complianceMonitoring: true,

    riskRegister: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedManagement: true,

    automatedAggregation: true,

    approvalWorkflow: true,

    auditTrail: true,

    historicalTracking: true,

    enterpriseReporting: true,

    qualityAssurance: true,

  },

};