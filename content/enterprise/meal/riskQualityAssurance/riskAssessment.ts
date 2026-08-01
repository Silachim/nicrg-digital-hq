/* =====================================================================
   Enterprise Risk Assessment Framework
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Risk Assessment
===================================================================== */

export const riskAssessment: T.RiskAssessment = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-risk-assessment",

  code: "NICRG-RQA-RA-001",

  version: "1.0.0",

  badge: "Risk Assessment",

  title: "Enterprise Risk Assessment Framework",

  description:
    "Enterprise framework for evaluating, prioritizing, modeling, and continuously reassessing organizational risks using qualitative, quantitative, predictive, and AI-assisted methodologies.",

  status: "Active",

  owner: "Enterprise Risk Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Assessment Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "RA-001",

      code: "ASSESSMENT-001",

      riskId: "ER-001",

      assessmentType: "Qualitative",

      assessmentMethod: "Risk Matrix",

      assessor: "",

      assessmentDate: "",

      likelihoodScore: 0,

      impactScore: 0,

      velocityScore: 0,

      persistenceScore: 0,

      detectabilityScore: 0,

      vulnerabilityScore: 0,

      controlEffectiveness: 0,

      inherentRiskScore: 0,

      residualRiskScore: 0,

      targetRiskScore: 0,

      confidenceLevel: 0,

      uncertaintyLevel: 0,

      scenarioAnalysisCompleted: false,

      sensitivityAnalysisCompleted: false,

      monteCarloSimulation: false,

      assumptions: [],

      recommendations: [],

      nextAssessmentDate: "",

      aiRiskScore: 0,

      aiSummary: "",

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Assessment Types
  ----------------------------------------------------------------- */

  assessmentTypes: [

    "Qualitative",

    "Quantitative",

    "Semi-Quantitative",

    "Strategic",

    "Operational",

    "Project",

    "Programme",

    "Compliance",

    "Cybersecurity",

    "Research",

  ],

  /* -----------------------------------------------------------------
     Assessment Methods
  ----------------------------------------------------------------- */

  methods: [

    "Risk Matrix",

    "Bow-Tie Analysis",

    "Scenario Analysis",

    "Sensitivity Analysis",

    "Monte Carlo Simulation",

    "SWIFT",

    "FMEA",

    "Root Cause Analysis",

    "Expert Judgment",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    qualitativeAssessment: true,

    quantitativeAssessment: true,

    dynamicRiskScoring: true,

    scenarioModeling: true,

    sensitivityAnalysis: true,

    controlAssessment: true,

    confidenceScoring: true,

    uncertaintyMeasurement: true,

    riskInterdependencyMapping: true,

    enterpriseHeatMaps: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    predictiveRiskScoring: true,

    emergingRiskPrediction: true,

    automaticPrioritization: true,

    anomalyDetection: true,

    controlGapDetection: true,

    scenarioGeneration: true,

    recommendationEngine: true,

    executiveInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    enterpriseRiskHeatMap: true,

    likelihoodDistribution: true,

    impactDistribution: true,

    riskVelocityAnalysis: true,

    residualRiskAnalysis: true,

    controlEffectivenessAnalysis: true,

    scenarioComparison: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    enterpriseRiskRegister: true,

    riskTreatmentControls: true,

    qualityAssurance: true,

    complianceManagement: true,

    internalAudit: true,

    businessContinuity: true,

    analyticsDashboard: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    standardizedAssessmentFramework: true,

    independentReview: true,

    approvalWorkflow: true,

    assessmentHistory: true,

    auditTrail: true,

    versionControl: true,

    enterpriseReporting: true,

    continuousMonitoring: true,

  },

};