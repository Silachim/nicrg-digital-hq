/* =====================================================================
   Enterprise Activity Monitoring
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Activity Monitoring
===================================================================== */

export const fieldMonitoring: T.FieldMonitoring = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-activity-monitoring",

  code: "NICRG-MEAL-FM-001",

  version: "1.0.0",

  badge: "Activity Monitoring",

  title: "Enterprise Activity Monitoring",

  description:
    "Enterprise framework supporting the planning, execution, documentation, verification, and follow-up of institutional monitoring activities across programmes, projects, grants, research, community engagement, administrative operations, and strategic initiatives.",

  status: "Active",

  owner: "Enterprise MEAL Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Monthly",

  /* -----------------------------------------------------------------
     Monitoring Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "FM-001",

      code: "MONITOR-001",

      title: "Sample Monitoring Activity",

      description:
        "Illustrative monitoring activity for enterprise implementation.",

      organizationalLevel: "Enterprise",

      clusterId: "",

      departmentId: "",

      programmeId: "",

      projectId: "",

      grantId: "",

      initiativeId: "",

      relatedIndicators: [

        "PI-001",

      ],

      monitoringType: "Project Monitoring",

      deliveryMode: "Physical",

      location: "",

      monitoringTeam: [],

      leadOfficer: "",

      plannedDate: "",

      actualDate: "",

      duration: "",

      status: "Planned",

      findings: [],

      strengths: [],

      challenges: [],

      recommendations: [],

      correctiveActions: [],

      followUpRequired: true,

      followUpDate: "",

      supportingEvidence: [],

      overallPerformance: "Satisfactory",

      approvedBy: "",

      approvalDate: "",

      remarks: "",

    },

  ],

  /* -----------------------------------------------------------------
     Monitoring Types
  ----------------------------------------------------------------- */

  monitoringTypes: [

    "Research Monitoring",

    "Programme Monitoring",

    "Project Monitoring",

    "Grant Monitoring",

    "Community Engagement Monitoring",

    "Training Monitoring",

    "Conference Monitoring",

    "Field Visit",

    "Laboratory Monitoring",

    "Classroom Observation",

    "Policy Monitoring",

    "Administrative Monitoring",

    "Compliance Monitoring",

    "ICT Monitoring",

    "Financial Monitoring",

  ],

  /* -----------------------------------------------------------------
     Delivery Modes
  ----------------------------------------------------------------- */

  deliveryModes: [

    "Physical",

    "Virtual",

    "Hybrid",

  ],

  /* -----------------------------------------------------------------
     Performance Ratings
  ----------------------------------------------------------------- */

  performanceRatings: [

    "Excellent",

    "Good",

    "Satisfactory",

    "Needs Improvement",

    "Unsatisfactory",

  ],

  /* -----------------------------------------------------------------
     Statuses
  ----------------------------------------------------------------- */

  statuses: [

    "Planned",

    "Scheduled",

    "In Progress",

    "Completed",

    "Cancelled",

    "Postponed",

  ],

  /* -----------------------------------------------------------------
     Monitoring Features
  ----------------------------------------------------------------- */

  monitoringFeatures: {

    gpsTrackingSupported: true,

    photoEvidenceSupported: true,

    videoEvidenceSupported: true,

    documentAttachmentsSupported: true,

    digitalSignaturesSupported: true,

    offlineDataCollectionSupported: true,

    realTimeSynchronization: true,

    automatedNotifications: true,

    followUpTracking: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    monitoringCoverage: true,

    implementationQuality: true,

    recommendationTracking: true,

    correctiveActionTracking: true,

    performanceTrendAnalysis: true,

    crossClusterComparison: true,

    executiveReporting: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    indicatorRegistry: true,

    baselinesAndTargets: true,

    milestones: true,

    progressTracking: true,

    complianceMonitoring: true,

    evidenceRepository: true,

    riskRegister: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedManagement: true,

    approvalWorkflow: true,

    auditTrail: true,

    evidenceRequired: true,

    versionControl: true,

    enterpriseReporting: true,

    qualityAssurance: true,

  },

};