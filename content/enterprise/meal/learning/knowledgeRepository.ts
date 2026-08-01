/* =====================================================================
   Enterprise Knowledge Repository
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Knowledge Repository
===================================================================== */

export const knowledgeRepository: T.KnowledgeRepository = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-knowledge-repository",

  code: "NICRG-MEAL-KR-001",

  version: "1.0.0",

  badge: "Knowledge Repository",

  title: "Enterprise Knowledge Repository",

  description:
    "Central enterprise repository for capturing, organizing, preserving, discovering, and reusing institutional knowledge generated across the NICRG ecosystem.",

  status: "Active",

  owner: "Enterprise Knowledge Management Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Knowledge Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "KN-001",

      code: "KNOWLEDGE-001",

      title: "Sample Knowledge Asset",

      description:
        "Illustrative institutional knowledge record.",

      knowledgeType: "Lesson Learned",

      organizationalLevel: "Enterprise",

      sourceDomain: "Evaluation",

      sourceModule: "Evaluation Reports",

      sourceReference: "ER-001",

      contributor: "",

      contributorRole: "",

      contributors: [],

      keywords: [],

      taxonomy: [],

      knowledgeArea: "",

      strategicObjectiveId: "SO-001",

      programmeId: "",

      projectId: "",

      grantId: "",

      publicationStatus: "Draft",

      approvalStatus: "Pending",

      versionNumber: "1.0",

      reviewDate: "",

      expiryDate: "",

      visibility: "Enterprise",

      reusable: true,

      aiSummary: "",

      aiTags: [],

      linkedEvidence: [],

      linkedLessons: [],

      linkedBestPractices: [],

      linkedInnovations: [],

      attachments: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Knowledge Types
  ----------------------------------------------------------------- */

  knowledgeTypes: [

    "Lesson Learned",

    "Best Practice",

    "Standard Operating Procedure",

    "Case Study",

    "Research Finding",

    "Policy",

    "Framework",

    "Template",

    "Toolkit",

    "Methodology",

    "Innovation",

    "Technical Note",

    "Decision Record",

    "Guideline",

    "Training Material",

  ],

  /* -----------------------------------------------------------------
     Publication Status
  ----------------------------------------------------------------- */

  publicationStatuses: [

    "Draft",

    "Under Review",

    "Approved",

    "Published",

    "Archived",

  ],

  /* -----------------------------------------------------------------
     Visibility
  ----------------------------------------------------------------- */

  visibilityLevels: [

    "Private",

    "Department",

    "Cluster",

    "Enterprise",

    "Public",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    enterpriseSearch: true,

    taxonomyManagement: true,

    metadataManagement: true,

    semanticSearch: true,

    versionControl: true,

    approvalWorkflow: true,

    knowledgeReuseTracking: true,

    citationTracking: true,

    aiKnowledgeExtraction: true,

    aiKnowledgeRecommendations: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    automaticTagging: true,

    semanticClassification: true,

    duplicateDetection: true,

    knowledgeGapAnalysis: true,

    relatedKnowledgeDiscovery: true,

    recommendationEngine: true,

    executiveKnowledgeInsights: true,

    enterpriseKnowledgeGraph: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    repositoryGrowth: true,

    knowledgeReuse: true,

    contributorAnalysis: true,

    domainCoverage: true,

    searchAnalytics: true,

    knowledgeImpact: true,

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

    riskQualityDomain: true,

    evidenceRepository: true,

    analyticsDomain: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    knowledgeApproval: true,

    peerReview: true,

    versionControl: true,

    auditTrail: true,

    retentionManagement: true,

    accessControl: true,

    enterpriseStandards: true,

    continuousImprovement: true,

  },

};