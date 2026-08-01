/* =====================================================================
   Enterprise Advanced Analytics & Data Science Platform (EAADSP)
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Advanced Analytics & Data Science
===================================================================== */

export const advancedAnalyticsDataScience: T.AdvancedAnalyticsDataScience = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-advanced-analytics-data-science",

  code: "NICRG-AADS-001",

  version: "1.0.0",

  badge: "Advanced Analytics",

  title: "Enterprise Advanced Analytics & Data Science Platform",

  description:
    "Enterprise platform for predictive analytics, statistical modeling, machine learning, optimization, simulation, forecasting, experimentation, and advanced decision support.",

  status: "Active",

  owner: "Chief Data Science Officer",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Model Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "MODEL-001",

      code: "DS-001",

      title: "Sample Predictive Model",

      modelType: "Prediction",

      algorithm: "",

      owner: "",

      version: "1.0",

      trainingStatus: "Draft",

      deploymentStatus: "Development",

      accuracyScore: 0,

      precisionScore: 0,

      recallScore: 0,

      explainabilityScore: 0,

      fairnessScore: 0,

      monitoringStatus: "Pending",

      aiSummary: "",

      aiRecommendations: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Analytics Categories
  ----------------------------------------------------------------- */

  analyticsTypes: [

    "Descriptive",

    "Diagnostic",

    "Predictive",

    "Prescriptive",

    "Optimization",

    "Simulation",

    "Forecasting",

    "Experimental",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    predictiveAnalytics: true,

    prescriptiveAnalytics: true,

    statisticalModeling: true,

    forecasting: true,

    timeSeriesAnalysis: true,

    optimizationModels: true,

    scenarioAnalysis: true,

    monteCarloSimulation: true,

    whatIfAnalysis: true,

    causalInference: true,

    cohortAnalysis: true,

    survivalAnalysis: true,

    experimentation: true,

    featureEngineering: true,

    modelRegistry: true,

    modelMonitoring: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    machineLearning: true,

    deepLearning: true,

    automatedModelSelection: true,

    hyperparameterOptimization: true,

    anomalyDetection: true,

    recommendationModels: true,

    naturalLanguageInsights: true,

    explainableAI: true,

  },

  /* -----------------------------------------------------------------
     Model Governance
  ----------------------------------------------------------------- */

  governance: {

    modelValidation: true,

    modelApprovalWorkflow: true,

    modelVersionControl: true,

    biasAssessment: true,

    fairnessMonitoring: true,

    explainabilityAssessment: true,

    modelAuditTrail: true,

    modelRetirement: true,

  },

  /* -----------------------------------------------------------------
     Analytics Outputs
  ----------------------------------------------------------------- */

  outputs: {

    forecasts: true,

    simulations: true,

    optimizationRecommendations: true,

    scenarioReports: true,

    riskPredictions: true,

    executiveInsights: true,

    confidenceIntervals: true,

    sensitivityAnalysis: true,

  },

  /* -----------------------------------------------------------------
     Enterprise Integration
  ----------------------------------------------------------------- */

  integrations: {

    enterpriseAnalyticsEngine: true,

    businessIntelligenceReporting: true,

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    riskQualityAssuranceDomain: true,

    evidenceRepositoryDomain: true,

    executiveDashboard: true,

    executiveIntelligencePanel: true,

  },

  /* -----------------------------------------------------------------
     Enterprise Governance
  ----------------------------------------------------------------- */

  governanceFramework: {

    enterpriseAIFramework: true,

    responsibleAI: true,

    reproducibility: true,

    auditability: true,

    dataLineage: true,

    roleBasedAccess: true,

    complianceMonitoring: true,

    continuousImprovement: true,

  },

};