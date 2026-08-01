/* =====================================================================
   Enterprise Risk Register
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Risk Register
===================================================================== */

export const enterpriseRiskRegister: T.EnterpriseRiskRegister = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-risk-register",

  code: "NICRG-RQA-RISK-001",

  version: "1.0.0",

  badge: "Enterprise Risk Register",

  title: "Enterprise Risk Register",

  description:
    "Central enterprise repository for identifying, assessing, prioritizing, monitoring, treating, and governing organizational risks across strategy, programmes, operations, finance, technology, compliance, research, and partnerships.",

  status: "Active",

  owner: "Enterprise Risk Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Risk Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "RISK-001",

      code: "ER-001",

      title: "Sample Strategic Risk",

      description:
        "Illustrative enterprise risk record.",

      category: "Strategic",

      organizationalLevel: "Enterprise",

      strategicObjectiveId: "SO-001",

      programmeId: "",

      projectId: "",

      grantId: "",

      riskOwner: "",

      riskCoordinator: "",

      source: "",

      cause: "",

      event: "",

      consequence: "",

      likelihood: "Medium",

      impact: "High",

      inherentRiskScore: 0,

      residualRiskScore: 0,

      targetRiskScore: 0,

      riskAppetite: "Moderate",

      riskTolerance: "Medium",

      treatmentStrategy: "Mitigate",

      treatmentPlan: [],

      controls: [],

      keyRiskIndicators: [],

      linkedIssues: [],

      linkedAudits: [],

      linkedComplianceRequirements: [],

      linkedEvidence: [],

      reviewDate: "",

      nextReviewDate: "",

      status: "Open",

      aiSummary: "",

      aiRecommendations: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Risk Categories
  ----------------------------------------------------------------- */

  categories: [

    "Strategic",

    "Operational",

    "Financial",

    "Compliance",

    "Legal",

    "Technology",

    "Cybersecurity",

    "Information Security",

    "Research",

    "Programme",

    "Project",

    "Partnership",

    "Procurement",

    "Human Resources",

    "Health & Safety",

    "Environmental",

    "Reputational",

    "Political",

    "Fraud",

    "Artificial Intelligence",

  ],

  /* -----------------------------------------------------------------
     Likelihood Scale
  ----------------------------------------------------------------- */

  likelihoodLevels: [

    "Very Low",

    "Low",

    "Medium",

    "High",

    "Very High",

  ],

  /* -----------------------------------------------------------------
     Impact Scale
  ----------------------------------------------------------------- */

  impactLevels: [

    "Very Low",

    "Low",

    "Medium",

    "High",

    "Critical",

  ],

  /* -----------------------------------------------------------------
     Risk Appetite
  ----------------------------------------------------------------- */

  riskAppetiteLevels: [

    "Minimal",

    "Low",

    "Moderate",

    "High",

  ],

  /* -----------------------------------------------------------------
     Treatment Strategies
  ----------------------------------------------------------------- */

  treatmentStrategies: [

    "Accept",

    "Avoid",

    "Mitigate",

    "Transfer",

    "Share",

    "Exploit",

  ],

  /* -----------------------------------------------------------------
     Risk Status
  ----------------------------------------------------------------- */

  statuses: [

    "Open",

    "Monitoring",

    "Mitigated",

    "Closed",

    "Accepted",

    "Escalated",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    enterpriseRiskRegister: true,

    riskOwnership: true,

    riskScoring: true,

    heatMapGeneration: true,

    keyRiskIndicators: true,

    treatmentPlanning: true,

    controlManagement: true,

    riskEscalation: true,

    riskReviewWorkflow: true,

    enterpriseRiskReporting: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    emergingRiskDetection: true,

    predictiveRiskAnalysis: true,

    controlEffectivenessPrediction: true,

    treatmentRecommendations: true,

    duplicateRiskDetection: true,

    riskTrendAnalysis: true,

    enterpriseRiskForecasting: true,

    executiveRiskInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    enterpriseRiskProfile: true,

    riskDistribution: true,

    riskHeatMap: true,

    treatmentPerformance: true,

    controlEffectiveness: true,

    residualRiskAnalysis: true,

    strategicRiskAnalysis: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    complianceManagement: true,

    internalAudit: true,

    businessContinuity: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    riskGovernanceFramework: true,

    threeLinesModel: true,

    roleBasedAccess: true,

    auditTrail: true,

    versionControl: true,

    executiveOversight: true,

    boardReporting: true,

    continuousMonitoring: true,

  },

};