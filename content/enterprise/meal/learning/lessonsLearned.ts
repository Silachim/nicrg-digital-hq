/* =====================================================================
   Enterprise Lessons Learned Framework
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Lessons Learned
===================================================================== */

export const lessonsLearned: T.LessonsLearned = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-lessons-learned",

  code: "NICRG-MEAL-LL-001",

  version: "1.0.0",

  badge: "Lessons Learned",

  title: "Enterprise Lessons Learned Framework",

  description:
    "Enterprise framework for capturing, validating, classifying, disseminating, and reusing lessons generated from planning, implementation, monitoring, evaluation, accountability, research, operations, and organizational learning.",

  status: "Active",

  owner: "Enterprise Knowledge Management Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Lessons Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "LL-001",

      code: "LESSON-001",

      title: "Sample Lesson Learned",

      description:
        "Illustrative lesson captured from organizational implementation.",

      lessonCategory: "Programme Implementation",

      organizationalLevel: "Enterprise",

      sourceDomain: "Evaluation",

      sourceModule: "Evaluation Reports",

      sourceReference: "ER-001",

      strategicObjectiveId: "SO-001",

      programmeId: "",

      projectId: "",

      grantId: "",

      rootCause: "",

      context: "",

      lessonStatement: "",

      implications: "",

      recommendedActions: [],

      applicability: [

        "Programme",

        "Project",

      ],

      validationStatus: "Draft",

      approvalStatus: "Pending",

      priority: "Medium",

      reusable: true,

      promotedToBestPractice: false,

      linkedKnowledgeAsset: "KN-001",

      linkedEvidence: [],

      linkedRecommendations: [],

      linkedRisks: [],

      linkedInnovations: [],

      aiSummary: "",

      aiKeywords: [],

      aiSuggestedDomains: [],

      attachments: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Lesson Categories
  ----------------------------------------------------------------- */

  lessonCategories: [

    "Programme Implementation",

    "Project Management",

    "Monitoring",

    "Evaluation",

    "Accountability",

    "Research",

    "Innovation",

    "Operations",

    "Governance",

    "Risk Management",

    "Technology",

    "Partnership",

    "Finance",

    "Human Resources",

    "Policy",

  ],

  /* -----------------------------------------------------------------
     Validation Status
  ----------------------------------------------------------------- */

  validationStatuses: [

    "Draft",

    "Under Review",

    "Validated",

    "Rejected",

    "Archived",

  ],

  /* -----------------------------------------------------------------
     Priorities
  ----------------------------------------------------------------- */

  priorities: [

    "Critical",

    "High",

    "Medium",

    "Low",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    lessonCapture: true,

    structuredValidation: true,

    rootCauseAnalysis: true,

    lessonClassification: true,

    lessonReuseTracking: true,

    promotionToBestPractice: true,

    crossDomainSharing: true,

    aiKnowledgeExtraction: true,

    organizationalMemory: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    lessonSummarization: true,

    automaticClassification: true,

    semanticTagging: true,

    duplicateDetection: true,

    lessonRecommendation: true,

    impactPrediction: true,

    emergingPatternDetection: true,

    enterpriseKnowledgeGraph: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    lessonsCaptured: true,

    lessonsValidated: true,

    lessonsReused: true,

    promotionRateToBestPractice: true,

    domainCoverage: true,

    implementationImpact: true,

    executiveLearningDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    knowledgeRepository: true,

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    riskQualityDomain: true,

    innovationManagement: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    standardizedCapture: true,

    peerReview: true,

    approvalWorkflow: true,

    versionControl: true,

    auditTrail: true,

    enterpriseTaxonomy: true,

    enterpriseReporting: true,

    continuousLearning: true,

  },

};