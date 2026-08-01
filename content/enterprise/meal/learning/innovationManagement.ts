/* =====================================================================
   Enterprise Innovation Lifecycle Management System
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Innovation Management
===================================================================== */

export const innovationManagement: T.InnovationManagement = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-innovation-management",

  code: "NICRG-MEAL-IM-001",

  version: "1.0.0",

  badge: "Innovation",

  title: "Enterprise Innovation Lifecycle Management System",

  description:
    "Enterprise framework for discovering, evaluating, developing, piloting, scaling, and governing innovations that improve organizational performance, programmes, services, research, operations, and strategic outcomes.",

  status: "Active",

  owner: "Enterprise Innovation Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Innovation Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "INN-001",

      code: "INNOVATION-001",

      title: "Sample Innovation",

      description:
        "Illustrative enterprise innovation initiative.",

      innovationType: "Process Improvement",

      category: "Programme Management",

      strategicObjectiveId: "SO-001",

      organizationalLevel: "Enterprise",

      sourceIdea: "",

      sourceLessonId: "LL-001",

      sourceBestPracticeId: "BP-001",

      sourceKnowledgeAsset: "KN-001",

      sourceResearch: "",

      innovationOwner: "",

      innovationTeam: [],

      stage: "Idea",

      priority: "Medium",

      feasibilityScore: 0,

      innovationScore: 0,

      expectedImpactScore: 0,

      implementationComplexity: "Medium",

      estimatedCost: 0,

      expectedBenefits: [],

      beneficiaries: [],

      risks: [],

      mitigationMeasures: [],

      pilotRequired: true,

      pilotStatus: "Not Started",

      pilotResults: [],

      scaleDecision: "Pending",

      implementationStatus: "Planning",

      realizationMetrics: [],

      linkedProjects: [],

      linkedEvidence: [],

      linkedPolicies: [],

      linkedSOPs: [],

      aiSummary: "",

      aiRecommendations: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Innovation Types
  ----------------------------------------------------------------- */

  innovationTypes: [

    "Process Improvement",

    "Programme Innovation",

    "Service Innovation",

    "Policy Innovation",

    "Research Innovation",

    "Technology Innovation",

    "Digital Transformation",

    "Artificial Intelligence",

    "Governance Innovation",

    "Business Model Innovation",

    "Community Innovation",

    "Operational Innovation",

  ],

  /* -----------------------------------------------------------------
     Innovation Stages
  ----------------------------------------------------------------- */

  stages: [

    "Idea",

    "Screening",

    "Concept",

    "Evaluation",

    "Prototype",

    "Pilot",

    "Validation",

    "Scale-Up",

    "Institutionalized",

    "Retired",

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
     Pilot Status
  ----------------------------------------------------------------- */

  pilotStatuses: [

    "Not Started",

    "Planning",

    "In Progress",

    "Completed",

    "Successful",

    "Unsuccessful",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    ideaManagement: true,

    innovationPortfolio: true,

    stageGateWorkflow: true,

    pilotManagement: true,

    benefitsRealization: true,

    innovationChallenges: true,

    hackathonManagement: true,

    processImprovementTracking: true,

    researchTranslation: true,

    innovationGovernance: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    ideaClustering: true,

    duplicateDetection: true,

    innovationScoring: true,

    feasibilityPrediction: true,

    impactForecasting: true,

    portfolioOptimization: true,

    recommendationEngine: true,

    executiveInnovationInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    innovationPipeline: true,

    portfolioPerformance: true,

    implementationRate: true,

    pilotSuccessRate: true,

    benefitsRealization: true,

    returnOnInnovation: true,

    organizationalInnovationIndex: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    knowledgeRepository: true,

    lessonsLearned: true,

    bestPractices: true,

    knowledgeSharing: true,

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    riskQualityDomain: true,

    researchDomain: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    stageGateApproval: true,

    executiveReview: true,

    portfolioGovernance: true,

    evidenceBasedDecisionMaking: true,

    auditTrail: true,

    versionControl: true,

    innovationPolicyCompliance: true,

    continuousImprovement: true,

  },

};