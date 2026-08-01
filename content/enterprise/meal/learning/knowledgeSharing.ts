/* =====================================================================
   Enterprise Knowledge Distribution & Collaboration Framework
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Knowledge Sharing
===================================================================== */

export const knowledgeSharing: T.KnowledgeSharing = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-knowledge-sharing",

  code: "NICRG-MEAL-KS-001",

  version: "1.0.0",

  badge: "Knowledge Sharing",

  title: "Enterprise Knowledge Distribution & Collaboration Framework",

  description:
    "Enterprise framework for publishing, disseminating, exchanging, promoting, and measuring organizational knowledge across departments, programmes, partners, and stakeholders.",

  status: "Active",

  owner: "Enterprise Knowledge Management Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Sharing Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "KS-001",

      code: "SHARING-001",

      title: "Sample Knowledge Sharing Activity",

      description:
        "Illustrative enterprise knowledge dissemination activity.",

      sharingType: "Knowledge Webinar",

      audience: "Enterprise",

      sourceKnowledgeAsset: "KN-001",

      sourceLessonId: "LL-001",

      sourceBestPracticeId: "BP-001",

      organizer: "",

      presenters: [],

      participants: [],

      publicationDate: "",

      deliveryMethod: "Virtual",

      communicationChannels: [],

      learningObjectives: [],

      expectedOutcomes: [],

      participationRate: 0,

      engagementScore: 0,

      usefulnessRating: 0,

      knowledgeTransferred: true,

      followUpActivities: [],

      aiSummary: "",

      aiRecommendations: [],

      supportingResources: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Sharing Types
  ----------------------------------------------------------------- */

  sharingTypes: [

    "Knowledge Webinar",

    "Workshop",

    "Seminar",

    "Conference",

    "Brown Bag Session",

    "Lunch and Learn",

    "Community Meeting",

    "Knowledge Bulletin",

    "Newsletter",

    "Research Presentation",

    "Case Study Review",

    "Digital Learning",

    "Podcast",

    "Video Learning",

    "Knowledge Campaign",

  ],

  /* -----------------------------------------------------------------
     Delivery Methods
  ----------------------------------------------------------------- */

  deliveryMethods: [

    "In Person",

    "Virtual",

    "Hybrid",

    "Self-Paced",

    "Mobile",

    "Knowledge Portal",

  ],

  /* -----------------------------------------------------------------
     Communication Channels
  ----------------------------------------------------------------- */

  communicationChannels: [

    "Email",

    "Enterprise Portal",

    "Learning Platform",

    "Mobile App",

    "Newsletter",

    "Community Forum",

    "Teams",

    "Slack",

    "Webinar",

    "Social Media",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    publicationWorkflow: true,

    knowledgeBroadcasting: true,

    eventManagement: true,

    webinarManagement: true,

    digitalLibrary: true,

    multimediaSupport: true,

    subscriptionManagement: true,

    notificationManagement: true,

    personalizedKnowledgeFeeds: true,

    collaborationSpaces: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    personalizedRecommendations: true,

    audienceSegmentation: true,

    knowledgeMatching: true,

    automaticSummarization: true,

    multilingualTranslation: true,

    engagementPrediction: true,

    contentOptimization: true,

    executiveInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    publicationReach: true,

    participationAnalysis: true,

    engagementAnalysis: true,

    knowledgeConsumption: true,

    contentPerformance: true,

    learningImpact: true,

    knowledgeReuseAnalysis: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    knowledgeRepository: true,

    lessonsLearned: true,

    bestPractices: true,

    communitiesOfPractice: true,

    innovationManagement: true,

    learningDashboard: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    publicationApproval: true,

    contentQualityReview: true,

    copyrightCompliance: true,

    accessControl: true,

    auditTrail: true,

    versionControl: true,

    enterpriseStandards: true,

    continuousImprovement: true,

  },

};