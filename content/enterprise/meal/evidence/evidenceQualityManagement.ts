/* =====================================================================
   Enterprise Evidence Quality Management System (EEQMS)
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Evidence Quality Management
===================================================================== */

export const evidenceQualityManagement: T.EvidenceQualityManagement = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-evidence-quality-management",

  code: "NICRG-EEMS-EQ-001",

  version: "1.0.0",

  badge: "Evidence Quality",

  title: "Enterprise Evidence Quality Management System",

  description:
    "Enterprise framework for measuring, validating, improving, monitoring, and governing the quality of organizational evidence across the enterprise.",

  status: "Active",

  owner: "Enterprise Evidence Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Quality Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "EQ-001",

      code: "QUALITY-001",

      evidenceId: "EV-001",

      assessmentDate: "",

      assessor: "",

      overallQualityScore: 0,

      readinessScore: 0,

      accuracyScore: 0,

      completenessScore: 0,

      consistencyScore: 0,

      timelinessScore: 0,

      validityScore: 0,

      reliabilityScore: 0,

      relevanceScore: 0,

      traceabilityScore: 0,

      accessibilityScore: 0,

      uniquenessScore: 0,

      integrityScore: 0,

      qualityLevel: "Good",

      issuesDetected: [],

      correctiveActions: [],

      qualityRulesTriggered: [],

      linkedVerification: "VERIFY-001",

      aiSummary: "",

      aiRecommendations: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Quality Dimensions
  ----------------------------------------------------------------- */

  qualityDimensions: [

    "Accuracy",

    "Completeness",

    "Consistency",

    "Timeliness",

    "Validity",

    "Reliability",

    "Relevance",

    "Traceability",

    "Accessibility",

    "Uniqueness",

    "Integrity",

  ],

  /* -----------------------------------------------------------------
     Quality Levels
  ----------------------------------------------------------------- */

  qualityLevels: [

    "Poor",

    "Fair",

    "Good",

    "Very Good",

    "Excellent",

  ],

  /* -----------------------------------------------------------------
     Readiness Categories
  ----------------------------------------------------------------- */

  readinessCategories: [

    "Not Ready",

    "Needs Improvement",

    "Operational",

    "Decision Ready",

    "Audit Ready",

    "Executive Ready",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    automatedQualityScoring: true,

    qualityRulesEngine: true,

    missingEvidenceDetection: true,

    crossSourceValidation: true,

    metadataQualityAssessment: true,

    duplicateQualityAnalysis: true,

    readinessAssessment: true,

    qualityCertification: true,

    continuousMonitoring: true,

    qualityImprovementTracking: true,

    benchmarkComparison: true,

    qualityHistory: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    qualityPrediction: true,

    anomalyDetection: true,

    consistencyAnalysis: true,

    completenessPrediction: true,

    recommendationEngine: true,

    semanticQualityAssessment: true,

    duplicateAnalysis: true,

    executiveInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    enterpriseQualityIndex: true,

    evidenceReadinessIndex: true,

    qualityTrendAnalysis: true,

    qualityGapAnalysis: true,

    missingEvidenceAnalysis: true,

    dimensionPerformance: true,

    enterpriseBenchmarking: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    evidenceRepository: true,

    evidenceVerification: true,

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    riskQualityAssuranceDomain: true,

    analyticsDomain: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    enterpriseQualityFramework: true,

    qualityReviewWorkflow: true,

    roleBasedAssessment: true,

    auditTrail: true,

    versionControl: true,

    qualityCertification: true,

    enterpriseReporting: true,

    continuousImprovement: true,

  },

};