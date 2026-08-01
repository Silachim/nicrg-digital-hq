/* =====================================================================
   Indicator Registry
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Indicator Monitoring Registry
===================================================================== */

export const indicatorRegistry: T.IndicatorRegistry = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "indicator-monitoring-registry",

  code: "NICRG-MEAL-MON-001",

  version: "1.0.0",

  badge: "Indicator Registry",

  title: "Enterprise Indicator Monitoring Registry",

  description:
    "The Indicator Monitoring Registry operationalizes enterprise performance indicators by managing reporting assignments, baseline values, targets, actual performance, reporting schedules, and data quality across all organizational levels.",

  status: "Active",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  owner: "Enterprise MEAL Office",

  reviewFrequency: "Quarterly",

  /* -----------------------------------------------------------------
     Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      indicatorId: "PI-001",

      indicatorCode: "RES-001",

      reportingUnit: "Office of Research & Innovation",

      organizationalLevel: "Enterprise",

      reportingFrequency: "Quarterly",

      baseline: 0,

      annualTarget: 0,

      quarterlyTargets: [

        0,

        0,

        0,

        0,

      ],

      actualValue: 0,

      progressPercentage: 0,

      reportingStatus: "Not Started",

      lastSubmission: "",

      nextSubmission: "",

      assignedOfficer: "",

      verificationStatus: "Pending",

      evidenceCount: 0,

      comments: "",

    },

  ],

  /* -----------------------------------------------------------------
     Reporting Status
  ----------------------------------------------------------------- */

  reportingStatuses: [

    "Not Started",

    "In Progress",

    "Submitted",

    "Verified",

    "Approved",

    "Overdue",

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
     Data Quality
  ----------------------------------------------------------------- */

  dataQuality: {

    completenessTracking: true,

    consistencyChecks: true,

    duplicateDetection: true,

    validationRules: true,

    evidenceVerification: true,

    automatedQualityChecks: true,

  },

  /* -----------------------------------------------------------------
     Monitoring Features
  ----------------------------------------------------------------- */

  monitoringFeatures: {

    automaticReminders: true,

    overdueAlerts: true,

    escalationWorkflow: true,

    dashboardSynchronization: true,

    auditTrail: true,

    historicalTracking: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    performanceIndicators: true,

    baselinesAndTargets: true,

    milestones: true,

    progressTracking: true,

    executiveDashboard: true,

    analytics: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedManagement: true,

    approvalWorkflow: true,

    roleBasedAccess: true,

    auditLogging: true,

    enterpriseReporting: true,

  },

};