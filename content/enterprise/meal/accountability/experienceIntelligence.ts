/* =====================================================================
   Enterprise Experience & Satisfaction Intelligence Framework
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Experience Intelligence
===================================================================== */

export const experienceIntelligence: T.ExperienceIntelligence = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-experience-intelligence",

  code: "NICRG-MEAL-EXI-001",

  version: "1.0.0",

  badge: "Experience Intelligence",

  title: "Enterprise Experience & Satisfaction Intelligence Framework",

  description:
    "Enterprise framework for measuring stakeholder experience, satisfaction, trust, confidence, loyalty, service quality, organizational reputation, and long-term relationship health across the institution.",

  status: "Active",

  owner: "Enterprise Accountability Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Assessment Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "EXP-001",

      code: "EXPERIENCE-001",

      title: "Sample Stakeholder Experience Assessment",

      stakeholderId: "STK-001",

      assessmentType: "Stakeholder Experience",

      organizationalLevel: "Enterprise",

      programmeId: "",

      projectId: "",

      grantId: "",

      surveyDate: "",

      overallSatisfaction: 0,

      experienceScore: 0,

      trustIndex: 0,

      confidenceIndex: 0,

      loyaltyIndex: 0,

      serviceQualityScore: 0,

      responseRate: 0,

      netPromoterScore: 0,

      customerEffortScore: 0,

      digitalExperienceScore: 0,

      accessibilityScore: 0,

      inclusivenessScore: 0,

      perceivedTransparency: 0,

      perceivedAccountability: 0,

      qualitativeFeedback: [],

      improvementSuggestions: [],

      improvementPriority: "Medium",

      aiDriverAnalysis: [],

      aiSummary: "",

      supportingEvidence: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Assessment Types
  ----------------------------------------------------------------- */

  assessmentTypes: [

    "Stakeholder Experience",

    "Beneficiary Experience",

    "Donor Confidence",

    "Partner Relationship",

    "Volunteer Experience",

    "Research Participant Experience",

    "Community Confidence",

    "Digital Service Experience",

    "Training Experience",

    "Employee Engagement",

  ],

  /* -----------------------------------------------------------------
     Improvement Priority
  ----------------------------------------------------------------- */

  priorities: [

    "Critical",

    "High",

    "Medium",

    "Low",

  ],

  /* -----------------------------------------------------------------
     Enterprise Metrics
  ----------------------------------------------------------------- */

  metrics: {

    overallSatisfaction: true,

    experienceIndex: true,

    trustIndex: true,

    confidenceIndex: true,

    loyaltyIndex: true,

    netPromoterScore: true,

    customerEffortScore: true,

    serviceQualityIndex: true,

    transparencyIndex: true,

    accountabilityIndex: true,

    accessibilityIndex: true,

    inclusivenessIndex: true,

    digitalExperienceIndex: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    satisfactionDrivers: true,

    predictiveSatisfaction: true,

    churnRiskPrediction: true,

    trustPrediction: true,

    sentimentAnalysis: true,

    rootCauseAnalysis: true,

    recommendationGeneration: true,

    benchmarkingInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    longitudinalTrendAnalysis: true,

    programmeComparison: true,

    departmentComparison: true,

    stakeholderComparison: true,

    trustTrendAnalysis: true,

    serviceQualityAnalysis: true,

    executiveScorecards: true,

    organizationalHealthIndex: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    stakeholderRegistry: true,

    stakeholderEngagement: true,

    feedbackManagement: true,

    complaintsManagement: true,

    grievanceRedress: true,

    learningDomain: true,

    riskQualityDomain: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    standardizedSurveyMethods: true,

    confidentiality: true,

    privacyProtection: true,

    roleBasedAccess: true,

    auditTrail: true,

    benchmarkManagement: true,

    enterpriseReporting: true,

    continuousImprovement: true,

  },

};