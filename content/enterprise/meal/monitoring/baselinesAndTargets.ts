/* =====================================================================
   Baselines & Targets
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Baselines & Targets
===================================================================== */

export const baselinesAndTargets: T.BaselinesAndTargets = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-baselines-targets",

  code: "NICRG-MEAL-BT-001",

  version: "1.0.0",

  badge: "Baselines & Targets",

  title: "Enterprise Baselines & Targets",

  description:
    "The Enterprise Baselines & Targets framework manages baseline values, planned targets, performance thresholds, and achievement tracking for all enterprise indicators across organizational levels.",

  status: "Active",

  owner: "Enterprise MEAL Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Quarterly",

  /* -----------------------------------------------------------------
     Baseline Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "BT-001",

      indicatorId: "PI-001",

      indicatorCode: "RES-001",

      organizationalLevel: "Enterprise",

      clusterId: "",

      departmentId: "",

      programmeId: "",

      projectId: "",

      grantId: "",

      geographicScope: "Institution",

      baselineYear: "2026",

      reportingYear: "2027",

      baselineValue: 0,

      annualTarget: 0,

      quarterlyTargets: [

        0,

        0,

        0,

        0,

      ],

      monthlyTargets: [],

      stretchTarget: 0,

      minimumThreshold: 0,

      currentAchievement: 0,

      variance: 0,

      variancePercentage: 0,

      trend: "Stable",

      confidenceLevel: "High",

      dataSource: "",

      collectionMethod: "",

      verificationStatus: "Pending",

      lastUpdated: "",

      approvedBy: "",

      approvalDate: "",

      remarks: "",

    },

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
     Confidence Levels
  ----------------------------------------------------------------- */

  confidenceLevels: [

    "Very High",

    "High",

    "Moderate",

    "Low",

    "Very Low",

  ],

  /* -----------------------------------------------------------------
     Verification Status
  ----------------------------------------------------------------- */

  verificationStatuses: [

    "Pending",

    "Under Review",

    "Verified",

    "Rejected",

    "Requires Revision",

  ],

  /* -----------------------------------------------------------------
     Forecasting
  ----------------------------------------------------------------- */

  forecasting: {

    annualProjection: true,

    quarterlyProjection: true,

    trendAnalysis: true,

    targetAchievementForecast: true,

    earlyWarningAlerts: true,

    predictiveAnalyticsReady: true,

  },

  /* -----------------------------------------------------------------
     Performance Thresholds
  ----------------------------------------------------------------- */

  thresholds: {

    excellent: 90,

    satisfactory: 75,

    needsImprovement: 50,

    critical: 25,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    varianceAnalysis: true,

    yearOverYearComparison: true,

    baselineComparison: true,

    targetAchievementTracking: true,

    institutionalBenchmarking: true,

    crossClusterBenchmarking: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    indicatorRegistry: true,

    performanceIndicators: true,

    milestones: true,

    progressTracking: true,

    executiveDashboard: true,

    analyticsDashboard: true,

    evaluationFramework: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedManagement: true,

    versionControl: true,

    approvalWorkflow: true,

    auditTrail: true,

    enterpriseReporting: true,

    historicalRetention: true,

  },

};