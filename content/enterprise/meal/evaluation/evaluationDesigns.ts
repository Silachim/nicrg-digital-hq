/* =====================================================================
   Enterprise Evaluation Design Library
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Evaluation Design Library
===================================================================== */

export const evaluationDesigns: T.EvaluationDesigns = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-evaluation-design-library",

  code: "NICRG-MEAL-ED-001",

  version: "1.0.0",

  badge: "Evaluation Designs",

  title: "Enterprise Evaluation Design Library",

  description:
    "A centralized library of standardized evaluation designs, methodologies, quality standards, and reusable templates supporting consistent enterprise-wide evaluations.",

  status: "Active",

  owner: "Enterprise Evaluation Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Annual",

  /* -----------------------------------------------------------------
     Design Templates
  ----------------------------------------------------------------- */

  templates: [

    {

      id: "ED-001",

      code: "OUTCOME-MM-001",

      version: "1.0",

      title: "Mixed Methods Outcome Evaluation",

      description:
        "Reusable enterprise template for conducting mixed-methods outcome evaluations.",

      evaluationPurpose:
        "Assess the extent to which intended outcomes have been achieved.",

      linkedTheoryOfChange: true,

      linkedLogicalFramework: true,

      linkedResultsFramework: true,

      evaluationQuestions: [

        "To what extent were the expected outcomes achieved?",

        "Which factors influenced implementation?",

        "What unintended outcomes emerged?",

      ],

      evaluationCriteria: [

        "Relevance",

        "Coherence",

        "Effectiveness",

        "Efficiency",

        "Impact",

        "Sustainability",

      ],

      methodology: "Mixed Methods",

      samplingStrategy:

        "Purposeful and probability sampling",

      dataCollectionMethods: [

        "Survey",

        "Interview",

        "Focus Group Discussion",

        "Observation",

        "Document Review",

      ],

      dataAnalysisMethods: [

        "Descriptive Statistics",

        "Inferential Statistics",

        "Thematic Analysis",

        "Triangulation",

      ],

      qualityAssurance: [

        "Peer Review",

        "Pilot Testing",

        "Data Validation",

        "Triangulation",

      ],

      ethicalSafeguards: [

        "Informed Consent",

        "Confidentiality",

        "Data Protection",

      ],

      biasMitigation: [

        "Multiple Data Sources",

        "Independent Review",

        "Sampling Controls",

      ],

      aiAssistedAnalysis: true,

      requiredCompetencies: [

        "Evaluation",

        "Statistics",

        "Qualitative Analysis",

        "Research Ethics",

      ],

      expectedDeliverables: [

        "Inception Report",

        "Data Collection Tools",

        "Evaluation Report",

        "Executive Summary",

        "Presentation",

      ],

      estimatedDurationDays: 90,

      estimatedBudget: 0,

      active: true,

    },

  ],

  /* -----------------------------------------------------------------
     Supported Evaluation Criteria
  ----------------------------------------------------------------- */

  supportedCriteria: [

    "Relevance",

    "Coherence",

    "Effectiveness",

    "Efficiency",

    "Impact",

    "Sustainability",

    "Equity",

    "Innovation",

    "Scalability",

  ],

  /* -----------------------------------------------------------------
     Supported Methodologies
  ----------------------------------------------------------------- */

  methodologies: [

    "Quantitative",

    "Qualitative",

    "Mixed Methods",

    "Theory-Based",

    "Realist",

    "Experimental",

    "Quasi Experimental",

    "Case Study",

    "Participatory",

    "Rapid Assessment",

    "Developmental",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    reusableTemplates: true,

    versionControl: true,

    peerReviewSupported: true,

    aiAssistedDesign: true,

    ethicsIntegration: true,

    qualityAssurance: true,

    methodologyValidation: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    evaluationRegistry: true,

    evaluationPlanning: true,

    planningDomain: true,

    monitoringDomain: true,

    evidenceRepository: true,

    analyticsDashboard: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedLibrary: true,

    approvalWorkflow: true,

    versionHistory: true,

    auditTrail: true,

    templateCertification: true,

    enterpriseReporting: true,

  },

};