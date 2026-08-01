/* =====================================================================
   Enterprise Milestones
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Milestone Management
===================================================================== */

export const milestones: T.Milestones = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-milestones",

  code: "NICRG-MEAL-MS-001",

  version: "1.0.0",

  badge: "Milestones",

  title: "Enterprise Milestone Management",

  description:
    "The Enterprise Milestone Management framework tracks strategic, operational, programme, project, grant, and institutional milestones throughout their lifecycle, ensuring timely implementation, accountability, and executive visibility.",

  status: "Active",

  owner: "Enterprise MEAL Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Monthly",

  /* -----------------------------------------------------------------
     Milestone Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "MS-001",

      code: "MILESTONE-001",

      title: "Sample Enterprise Milestone",

      description:
        "Example milestone demonstrating the enterprise milestone structure.",

      strategicObjectiveId: "SO-001",

      indicatorIds: [

        "PI-001",

      ],

      organizationalLevel: "Enterprise",

      clusterId: "",

      departmentId: "",

      programmeId: "",

      projectId: "",

      grantId: "",

      initiativeId: "",

      plannedStartDate: "",

      plannedCompletionDate: "",

      actualStartDate: "",

      actualCompletionDate: "",

      responsibleOffice:

        "Enterprise MEAL Office",

      owner: "",

      dependencies: [],

      deliverables: [

        "Deliverable 1",

      ],

      acceptanceCriteria: [

        "Acceptance criterion 1",

      ],

      completionPercentage: 0,

      status: "Planned",

      priority: "High",

      riskLevel: "Low",

      executiveVisibility: true,

      supportingEvidence: [],

      comments: "",

      approvedBy: "",

      approvalDate: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Status Categories
  ----------------------------------------------------------------- */

  statuses: [

    "Planned",

    "Not Started",

    "In Progress",

    "Completed",

    "Delayed",

    "Cancelled",

    "On Hold",

  ],

  /* -----------------------------------------------------------------
     Priority Levels
  ----------------------------------------------------------------- */

  priorities: [

    "Critical",

    "High",

    "Medium",

    "Low",

  ],

  /* -----------------------------------------------------------------
     Risk Levels
  ----------------------------------------------------------------- */

  riskLevels: [

    "Very Low",

    "Low",

    "Moderate",

    "High",

    "Critical",

  ],

  /* -----------------------------------------------------------------
     Monitoring Features
  ----------------------------------------------------------------- */

  monitoring: {

    progressTracking: true,

    dependencyTracking: true,

    scheduleVarianceTracking: true,

    overdueAlerts: true,

    executiveNotifications: true,

    automatedReminders: true,

    historicalTracking: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    completionRate: true,

    onTimeDeliveryRate: true,

    overdueAnalysis: true,

    dependencyAnalysis: true,

    workloadAnalysis: true,

    crossClusterReporting: true,

    enterprisePerformanceReporting: true,

  },

  /* -----------------------------------------------------------------
     Integrations
  ----------------------------------------------------------------- */

  integrations: {

    strategicObjectives: true,

    performanceIndicators: true,

    indicatorRegistry: true,

    baselinesAndTargets: true,

    progressTracking: true,

    evaluationFramework: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedManagement: true,

    roleBasedAccess: true,

    approvalWorkflow: true,

    auditTrail: true,

    versionControl: true,

    enterpriseReporting: true,

    evidenceRequired: true,

  },

};