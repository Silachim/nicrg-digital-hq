/* =====================================================================
   Enterprise Evaluation Planning
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Evaluation Planning
===================================================================== */

export const evaluationPlanning: T.EvaluationPlanning = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-evaluation-planning",

  code: "NICRG-MEAL-EPLAN-001",

  version: "1.0.0",

  badge: "Evaluation Planning",

  title: "Enterprise Evaluation Planning Framework",

  description:
    "Enterprise framework for planning, prioritizing, scheduling, resourcing, governing, and coordinating institutional evaluations across all organizational levels.",

  status: "Active",

  owner: "Enterprise Evaluation Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Annual",

  /* -----------------------------------------------------------------
     Planning Cycles
  ----------------------------------------------------------------- */

  planningCycles: [

    "Strategic Evaluation Plan",

    "Multi-Year Evaluation Plan",

    "Annual Evaluation Plan",

    "Quarterly Evaluation Schedule",

    "Special Evaluation Plan",

  ],

  /* -----------------------------------------------------------------
     Evaluation Plans
  ----------------------------------------------------------------- */

  plans: [

    {

      id: "PLAN-001",

      code: "EPLAN-001",

      title: "Annual Enterprise Evaluation Plan",

      description:
        "Illustrative enterprise evaluation planning record.",

      planningPeriod: "2027",

      evaluationIds: [

        "EV-001",

      ],

      strategicObjectives: [

        "SO-001",

      ],

      organizationalLevel: "Enterprise",

      priority: "High",

      estimatedBudget: 0,

      approvedBudget: 0,

      fundingSource: "",

      plannedStartDate: "",

      plannedEndDate: "",

      responsibleOffice:
        "Enterprise Evaluation Office",

      evaluationManager: "",

      stakeholders: [],

      externalEvaluatorRequired: false,

      procurementRequired: false,

      ethicsApprovalRequired: false,

      communicationPlanRequired: true,

      disseminationPlanRequired: true,

      riskAssessmentCompleted: false,

      dependencies: [],

      status: "Draft",

      approvedBy: "",

      approvalDate: "",

      remarks: "",

    },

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
     Plan Status
  ----------------------------------------------------------------- */

  statuses: [

    "Draft",

    "Under Review",

    "Approved",

    "Scheduled",

    "Active",

    "Completed",

    "Cancelled",

  ],

  /* -----------------------------------------------------------------
     Planning Features
  ----------------------------------------------------------------- */

  planningFeatures: {

    multiYearPlanning: true,

    annualPlanning: true,

    budgetPlanning: true,

    resourcePlanning: true,

    stakeholderPlanning: true,

    ethicsPlanning: true,

    procurementPlanning: true,

    communicationPlanning: true,

    disseminationPlanning: true,

    riskPlanning: true,

  },

  /* -----------------------------------------------------------------
     Scheduling
  ----------------------------------------------------------------- */

  scheduling: {

    calendarIntegration: true,

    milestoneSynchronization: true,

    automaticReminders: true,

    conflictDetection: true,

    workloadBalancing: true,

    executiveCalendarIntegration: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    evaluationRegistry: true,

    planningDomain: true,

    monitoringDomain: true,

    evidenceRepository: true,

    executiveDashboard: true,

    analyticsDashboard: true,

    enterpriseCalendar: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedPlanning: true,

    approvalWorkflow: true,

    auditTrail: true,

    versionControl: true,

    executiveApproval: true,

    documentRetention: true,

    continuousPlanning: true,

  },

};