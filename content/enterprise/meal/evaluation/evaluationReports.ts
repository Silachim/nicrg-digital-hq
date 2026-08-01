/* =====================================================================
   Enterprise Evaluation Reports
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Evaluation Reports Repository
===================================================================== */

export const evaluationReports: T.EvaluationReports = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-evaluation-reports",

  code: "NICRG-MEAL-ER-001",

  version: "1.0.0",

  badge: "Evaluation Reports",

  title: "Enterprise Evaluation Reports Repository",

  description:
    "Central repository for structured evaluation reports, executive summaries, findings, recommendations, lessons learned, supporting evidence, and institutional knowledge assets.",

  status: "Active",

  owner: "Enterprise Evaluation Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Report Repository
  ----------------------------------------------------------------- */

  reports: [

    {

      id: "ER-001",

      code: "REPORT-001",

      version: "1.0",

      title: "Sample Programme Evaluation Report",

      linkedEvaluation: "EV-001",

      publicationDate: "",

      reportStatus: "Draft",

      confidentialityLevel: "Internal",

      executiveSummary: "",

      background: "",

      evaluationObjectives: [],

      evaluationScope: "",

      methodology: "Mixed Methods",

      keyFindings: [],

      conclusions: [],

      recommendations: [],

      lessonsLearned: [],

      goodPractices: [],

      risksIdentified: [],

      supportingEvidence: [],

      linkedIndicators: [

        "PI-001",

      ],

      linkedStrategicObjectives: [

        "SO-001",

      ],

      managementResponseStatus: "Pending",

      followUpStatus: "Pending",

      aiIndexed: false,

      searchable: true,

      keywords: [],

      authors: [],

      reviewers: [],

      approvedBy: "",

      approvalDate: "",

      reportFile: "",

      executiveVisibility: true,

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Report Status
  ----------------------------------------------------------------- */

  reportStatuses: [

    "Draft",

    "Under Review",

    "Approved",

    "Published",

    "Archived",

  ],

  /* -----------------------------------------------------------------
     Confidentiality
  ----------------------------------------------------------------- */

  confidentialityLevels: [

    "Public",

    "Internal",

    "Restricted",

    "Confidential",

  ],

  /* -----------------------------------------------------------------
     Management Response Status
  ----------------------------------------------------------------- */

  managementResponseStatuses: [

    "Pending",

    "In Progress",

    "Completed",

  ],

  /* -----------------------------------------------------------------
     Follow-up Status
  ----------------------------------------------------------------- */

  followUpStatuses: [

    "Pending",

    "In Progress",

    "Completed",

    "Verified",

  ],

  /* -----------------------------------------------------------------
     Knowledge Management
  ----------------------------------------------------------------- */

  knowledgeManagement: {

    semanticSearch: true,

    aiKnowledgeExtraction: true,

    recommendationExtraction: true,

    lessonExtraction: true,

    crossEvaluationComparison: true,

    institutionalKnowledgeBase: true,

    citationManagement: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    recommendationTracking: true,

    recurringFindingAnalysis: true,

    lessonTrendAnalysis: true,

    strategicAlignmentAnalysis: true,

    executiveReporting: true,

    aiSummarization: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    evaluationRegistry: true,

    evaluationPlanning: true,

    evaluationDesigns: true,

    recommendations: true,

    managementResponse: true,

    followUpTracking: true,

    learningDomain: true,

    evidenceRepository: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedRepository: true,

    documentVersionControl: true,

    approvalWorkflow: true,

    auditTrail: true,

    retentionPolicy: true,

    enterpriseReporting: true,

    knowledgePreservation: true,

  },

};