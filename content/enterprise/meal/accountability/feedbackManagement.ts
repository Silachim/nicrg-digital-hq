/* =====================================================================
   Enterprise Voice of Stakeholders (VoS)
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Feedback Management
===================================================================== */

export const feedbackManagement: T.FeedbackManagement = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-feedback-management",

  code: "NICRG-MEAL-FBM-001",

  version: "1.0.0",

  badge: "Voice of Stakeholders",

  title: "Enterprise Voice of Stakeholders Framework",

  description:
    "Enterprise framework for collecting, managing, analyzing, responding to, and learning from stakeholder feedback across all organizational activities and engagement channels.",

  status: "Active",

  owner: "Enterprise Accountability Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Feedback Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "FB-001",

      code: "FEEDBACK-001",

      title: "Sample Stakeholder Feedback",

      description:
        "Illustrative stakeholder feedback record.",

      stakeholderId: "STK-001",

      stakeholderType: "Donor",

      organizationalLevel: "Enterprise",

      category: "Suggestion",

      channel: "Portal",

      submissionType: "Identified",

      submittedDate: "",

      relatedProgrammeId: "",

      relatedProjectId: "",

      relatedGrantId: "",

      relatedActivityId: "",

      priority: "Medium",

      sentiment: "Neutral",

      status: "Received",

      assignedOffice:

        "Enterprise Accountability Office",

      assignedOfficer: "",

      responseDueDate: "",

      responseDate: "",

      responseProvided: false,

      stakeholderSatisfied: false,

      closureDate: "",

      linkedRisks: [],

      linkedRecommendations: [],

      linkedLearningAssets: [],

      aiClassification: "",

      aiSentimentScore: 0,

      aiSummary: "",

      supportingEvidence: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Feedback Categories
  ----------------------------------------------------------------- */

  categories: [

    "General Feedback",

    "Suggestion",

    "Innovation Idea",

    "Compliment",

    "Recognition",

    "Service Request",

    "Information Request",

    "Question",

    "Concern",

    "Observation",

    "Consultation",

    "Training Feedback",

    "Research Feedback",

    "Event Feedback",

    "Survey Response",

  ],

  /* -----------------------------------------------------------------
     Submission Types
  ----------------------------------------------------------------- */

  submissionTypes: [

    "Identified",

    "Anonymous",

    "Confidential",

  ],

  /* -----------------------------------------------------------------
     Channels
  ----------------------------------------------------------------- */

  channels: [

    "Portal",

    "Email",

    "Website",

    "Mobile App",

    "WhatsApp",

    "SMS",

    "Phone",

    "Meeting",

    "Survey",

    "Social Media",

    "Suggestion Box",

  ],

  /* -----------------------------------------------------------------
     Statuses
  ----------------------------------------------------------------- */

  statuses: [

    "Received",

    "Acknowledged",

    "Assigned",

    "In Review",

    "Responded",

    "Closed",

    "Escalated",

  ],

  /* -----------------------------------------------------------------
     Priority Levels
  ----------------------------------------------------------------- */

  priorities: [

    "Critical",

    "High",

    "Medium",

    "Low",

  ],

  /* -----------------------------------------------------------------
     Sentiment Categories
  ----------------------------------------------------------------- */

  sentiments: [

    "Very Positive",

    "Positive",

    "Neutral",

    "Negative",

    "Very Negative",

  ],

  /* -----------------------------------------------------------------
     Service Standards
  ----------------------------------------------------------------- */

  serviceStandards: {

    automaticAcknowledgement: true,

    slaTracking: true,

    escalationRules: true,

    responseTimeMonitoring: true,

    closedLoopFeedback: true,

    stakeholderNotification: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    automaticClassification: true,

    sentimentAnalysis: true,

    topicExtraction: true,

    duplicateDetection: true,

    routingRecommendations: true,

    trendDetection: true,

    executiveInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    feedbackVolume: true,

    sentimentTrends: true,

    responsePerformance: true,

    slaCompliance: true,

    stakeholderSatisfaction: true,

    recurringThemes: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    stakeholderRegistry: true,

    complaintsManagement: true,

    grievanceRedress: true,

    citizenEngagement: true,

    satisfactionMeasurement: true,

    learningDomain: true,

    riskQualityDomain: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedManagement: true,

    privacyProtection: true,

    consentManagement: true,

    roleBasedAccess: true,

    auditTrail: true,

    retentionPolicy: true,

    enterpriseReporting: true,

    continuousImprovement: true,

  },

};