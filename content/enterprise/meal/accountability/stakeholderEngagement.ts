/* =====================================================================
   Enterprise Stakeholder Engagement Framework
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Stakeholder Engagement
===================================================================== */

export const stakeholderEngagement: T.StakeholderEngagement = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-stakeholder-engagement",

  code: "NICRG-MEAL-SE-001",

  version: "1.0.0",

  badge: "Stakeholder Engagement",

  title: "Enterprise Stakeholder Engagement Framework",

  description:
    "Enterprise framework for planning, managing, measuring, and strengthening stakeholder participation, collaboration, consultation, partnerships, transparency, and public trust across institutional activities.",

  status: "Active",

  owner: "Enterprise Accountability Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Engagement Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "ENG-001",

      code: "ENGAGEMENT-001",

      title: "Sample Stakeholder Engagement",

      description:
        "Illustrative stakeholder engagement activity.",

      stakeholderId: "STK-001",

      organizationalLevel: "Enterprise",

      engagementType: "Public Consultation",

      engagementMethod: "Workshop",

      purpose: "",

      strategicObjectiveId: "SO-001",

      relatedProgrammeId: "",

      relatedProjectId: "",

      relatedGrantId: "",

      plannedDate: "",

      actualDate: "",

      location: "",

      facilitator: "",

      participants: [],

      participationRate: 0,

      engagementQuality: "Good",

      outcomes: [],

      commitmentsMade: [],

      followUpActions: [],

      satisfactionScore: 0,

      trustImpactScore: 0,

      supportingEvidence: [],

      aiSummary: "",

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Engagement Types
  ----------------------------------------------------------------- */

  engagementTypes: [

    "Public Consultation",

    "Community Engagement",

    "Citizen Engagement",

    "Stakeholder Forum",

    "Town Hall",

    "Advisory Committee",

    "Focus Group",

    "Co-Creation Workshop",

    "Participatory Planning",

    "Participatory Budgeting",

    "Research Participant Engagement",

    "Volunteer Engagement",

    "Partner Engagement",

    "Policy Consultation",

    "Digital Engagement Campaign",

    "Public Disclosure",

  ],

  /* -----------------------------------------------------------------
     Engagement Methods
  ----------------------------------------------------------------- */

  engagementMethods: [

    "Workshop",

    "Meeting",

    "Survey",

    "Interview",

    "Focus Group",

    "Town Hall",

    "Conference",

    "Webinar",

    "Online Platform",

    "Social Media",

    "Community Visit",

    "Mobile Outreach",

  ],

  /* -----------------------------------------------------------------
     Quality Ratings
  ----------------------------------------------------------------- */

  qualityRatings: [

    "Excellent",

    "Good",

    "Satisfactory",

    "Needs Improvement",

    "Poor",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    engagementPlanning: true,

    stakeholderMapping: true,

    participationTracking: true,

    commitmentTracking: true,

    transparencyManagement: true,

    digitalEngagement: true,

    consultationManagement: true,

    collaborationManagement: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    engagementAnalysis: true,

    stakeholderInfluenceMapping: true,

    participationTrendAnalysis: true,

    trustPrediction: true,

    sentimentAnalysis: true,

    engagementRecommendations: true,

    executiveInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    engagementCoverage: true,

    participationRates: true,

    stakeholderRepresentation: true,

    engagementQuality: true,

    trustMetrics: true,

    transparencyMetrics: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    stakeholderRegistry: true,

    feedbackManagement: true,

    complaintsManagement: true,

    grievanceRedress: true,

    satisfactionMeasurement: true,

    planningDomain: true,

    learningDomain: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    inclusiveness: true,

    transparency: true,

    accountability: true,

    documentationRequired: true,

    auditTrail: true,

    roleBasedAccess: true,

    enterpriseReporting: true,

    continuousImprovement: true,

  },

};