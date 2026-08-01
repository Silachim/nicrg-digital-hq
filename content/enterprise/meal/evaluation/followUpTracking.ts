/* =====================================================================
   Enterprise Benefits Realization & Follow-up Framework
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Follow-up Tracking
===================================================================== */

export const followUpTracking: T.FollowUpTracking = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-follow-up-tracking",

  code: "NICRG-MEAL-FUT-001",

  version: "1.0.0",

  badge: "Follow-up",

  title: "Enterprise Benefits Realization & Follow-up Framework",

  description:
    "Enterprise framework for verifying implementation, measuring benefit realization, validating organizational improvements, assessing sustainability, and ensuring continuous institutional learning.",

  status: "Active",

  owner: "Enterprise Evaluation Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Quarterly",

  /* -----------------------------------------------------------------
     Follow-up Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "FU-001",

      code: "FOLLOWUP-001",

      version: "1.0",

      title: "Sample Follow-up Assessment",

      linkedEvaluation: "EV-001",

      linkedReport: "ER-001",

      linkedManagementResponse: "MR-001",

      linkedRecommendations: [

        "REC-001",

      ],

      linkedCorrectiveActions: [

        "ACT-001",

      ],

      followUpType: "Implementation Verification",

      verificationActivities: [

        "Document Review",

        "Stakeholder Interview",

      ],

      implementationVerified: false,

      implementationPercentage: 0,

      expectedBenefits: [

        "Improved organizational performance",

      ],

      realizedBenefits: [],

      outcomeAssessment: "Pending",

      sustainabilityAssessment: "Not Assessed",

      residualRisks: [],

      remainingGaps: [],

      additionalRecommendations: [],

      independentVerification: false,

      verificationOfficer: "",

      verificationDate: "",

      closureDecision: "Open",

      executiveApproval: false,

      approvedBy: "",

      approvalDate: "",

      lessonsTransferred: false,

      linkedLearningAssets: [],

      aiImplementationInsights: [],

      supportingEvidence: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Follow-up Types
  ----------------------------------------------------------------- */

  followUpTypes: [

    "Implementation Verification",

    "Benefit Realization",

    "Outcome Verification",

    "Impact Verification",

    "Compliance Verification",

    "Sustainability Assessment",

  ],

  /* -----------------------------------------------------------------
     Closure Decisions
  ----------------------------------------------------------------- */

  closureDecisions: [

    "Open",

    "Continue Monitoring",

    "Partially Closed",

    "Closed",

    "Reopen",

  ],

  /* -----------------------------------------------------------------
     Sustainability Ratings
  ----------------------------------------------------------------- */

  sustainabilityRatings: [

    "Very High",

    "High",

    "Moderate",

    "Low",

    "Not Assessed",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    benefitRealizationTracking: true,

    independentVerification: true,

    sustainabilityAssessment: true,

    residualRiskAssessment: true,

    lessonTransfer: true,

    executiveApprovalWorkflow: true,

    aiInsights: true,

    continuousImprovementSupport: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    implementationSuccessRate: true,

    benefitRealizationRate: true,

    sustainabilityIndex: true,

    recurringGapAnalysis: true,

    organizationalImprovementIndex: true,

    executiveScorecards: true,

    institutionalLearningMetrics: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    evaluationRegistry: true,

    evaluationReports: true,

    recommendations: true,

    managementResponse: true,

    progressTracking: true,

    learningDomain: true,

    evidenceRepository: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedManagement: true,

    independentVerificationRequired: true,

    executiveApprovalRequired: true,

    evidenceRequired: true,

    auditTrail: true,

    versionControl: true,

    enterpriseReporting: true,

    continuousImprovement: true,

  },

};