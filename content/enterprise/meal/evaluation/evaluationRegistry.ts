/* =====================================================================
   Enterprise Evaluation Registry
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Evaluation Registry
===================================================================== */

export const evaluationRegistry: T.EvaluationRegistry = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-evaluation-registry",

  code: "NICRG-MEAL-EVAL-001",

  version: "1.0.0",

  badge: "Evaluation Registry",

  title: "Enterprise Evaluation Registry",

  description:
    "The Enterprise Evaluation Registry serves as the authoritative repository for all institutional evaluations, impact assessments, organizational reviews, and independent evaluation activities conducted across the NICRG enterprise.",

  status: "Active",

  owner: "Enterprise Evaluation Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Quarterly",

  /* -----------------------------------------------------------------
     Evaluation Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "EV-001",

      code: "EVAL-001",

      title: "Sample Programme Evaluation",

      description:
        "Illustrative evaluation record for enterprise implementation.",

      evaluationType: "Outcome Evaluation",

      methodology: "Mixed Methods",

      organizationalLevel: "Programme",

      clusterId: "",

      departmentId: "",

      programmeId: "",

      projectId: "",

      grantId: "",

      initiativeId: "",

      strategicObjectiveId: "SO-001",

      linkedIndicators: [

        "PI-001",

      ],

      linkedMilestones: [

        "MS-001",

      ],

      plannedStartDate: "",

      plannedCompletionDate: "",

      actualStartDate: "",

      actualCompletionDate: "",

      evaluationStatus: "Planned",

      leadEvaluator: "",

      evaluationTeam: [],

      commissioner: "",

      budgetAllocated: 0,

      budgetSpent: 0,

      overallRating: "Not Rated",

      executiveVisibility: true,

      reportAvailable: false,

      recommendationsIssued: 0,

      managementResponseCompleted: false,

      followUpCompleted: false,

      remarks: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Evaluation Types
  ----------------------------------------------------------------- */

  evaluationTypes: [

    "Formative Evaluation",

    "Summative Evaluation",

    "Developmental Evaluation",

    "Process Evaluation",

    "Outcome Evaluation",

    "Impact Evaluation",

    "Performance Evaluation",

    "Organizational Evaluation",

    "Policy Evaluation",

    "Research Evaluation",

    "Programme Evaluation",

    "Project Evaluation",

    "Grant Evaluation",

    "Cost Effectiveness Evaluation",

    "Cost Benefit Analysis",

    "Meta Evaluation",

  ],

  /* -----------------------------------------------------------------
     Methodologies
  ----------------------------------------------------------------- */

  methodologies: [

    "Quantitative",

    "Qualitative",

    "Mixed Methods",

    "Theory-Based",

    "Realist Evaluation",

    "Experimental",

    "Quasi Experimental",

    "Case Study",

    "Participatory",

    "Rapid Assessment",

  ],

  /* -----------------------------------------------------------------
     Evaluation Status
  ----------------------------------------------------------------- */

  statuses: [

    "Planned",

    "Inception",

    "Data Collection",

    "Analysis",

    "Reporting",

    "Completed",

    "Archived",

    "Cancelled",

  ],

  /* -----------------------------------------------------------------
     Overall Ratings
  ----------------------------------------------------------------- */

  ratings: [

    "Excellent",

    "Good",

    "Satisfactory",

    "Needs Improvement",

    "Unsatisfactory",

    "Not Rated",

  ],

  /* -----------------------------------------------------------------
     Evaluation Features
  ----------------------------------------------------------------- */

  evaluationFeatures: {

    internalEvaluations: true,

    externalEvaluations: true,

    independentEvaluations: true,

    jointEvaluations: true,

    peerReviewSupported: true,

    ethicsCompliance: true,

    qualityAssurance: true,

    executiveReporting: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    planningDomain: true,

    monitoringDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    evidenceRepository: true,

    analyticsDashboard: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedManagement: true,

    approvalWorkflow: true,

    peerReviewRequired: true,

    auditTrail: true,

    versionControl: true,

    documentRetention: true,

    enterpriseReporting: true,

  },

};