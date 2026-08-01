/* =====================================================================
   Enterprise Expertise & Collaboration Network
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Communities of Practice
===================================================================== */

export const communitiesOfPractice: T.CommunitiesOfPractice = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-communities-of-practice",

  code: "NICRG-MEAL-COP-001",

  version: "1.0.0",

  badge: "Communities of Practice",

  title: "Enterprise Expertise & Collaboration Network",

  description:
    "Enterprise framework for connecting subject-matter experts, communities of practice, special interest groups, mentoring networks, collaborative learning, and organizational knowledge exchange.",

  status: "Active",

  owner: "Enterprise Knowledge Management Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Community Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "COP-001",

      code: "COMMUNITY-001",

      title: "Programme Evaluation Community",

      description:
        "Illustrative enterprise community of practice.",

      communityType: "Community of Practice",

      knowledgeDomain: "Evaluation",

      organizationalLevel: "Enterprise",

      purpose: "",

      objectives: [],

      communityLead: "",

      moderators: [],

      members: [],

      mentors: [],

      mentees: [],

      workingGroups: [],

      discussionForums: [],

      events: [],

      knowledgeAssets: [],

      collaborativeProjects: [],

      meetingFrequency: "Monthly",

      participationRate: 0,

      collaborationScore: 0,

      healthScore: 0,

      maturityLevel: "Developing",

      aiExpertiseMap: [],

      aiRecommendations: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Community Types
  ----------------------------------------------------------------- */

  communityTypes: [

    "Community of Practice",

    "Special Interest Group",

    "Research Network",

    "Expert Network",

    "Cross-Functional Team",

    "Innovation Lab",

    "Working Group",

    "Task Force",

    "Mentoring Network",

    "Learning Circle",

  ],

  /* -----------------------------------------------------------------
     Knowledge Domains
  ----------------------------------------------------------------- */

  knowledgeDomains: [

    "Planning",

    "Monitoring",

    "Evaluation",

    "Accountability",

    "Learning",

    "Research",

    "Innovation",

    "Risk Management",

    "Governance",

    "Technology",

    "Artificial Intelligence",

    "Finance",

    "Human Resources",

    "Operations",

    "Policy",

  ],

  /* -----------------------------------------------------------------
     Meeting Frequencies
  ----------------------------------------------------------------- */

  meetingFrequencies: [

    "Weekly",

    "Biweekly",

    "Monthly",

    "Quarterly",

    "Semi-Annual",

    "Annual",

    "On Demand",

  ],

  /* -----------------------------------------------------------------
     Community Maturity
  ----------------------------------------------------------------- */

  maturityLevels: [

    "Emerging",

    "Developing",

    "Established",

    "High Performing",

    "Strategic",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    expertDirectory: true,

    expertiseDiscovery: true,

    mentoringManagement: true,

    discussionManagement: true,

    collaborativeWorkspaces: true,

    webinarManagement: true,

    knowledgeExchange: true,

    crossDomainCollaboration: true,

    eventManagement: true,

    communityHealthMonitoring: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    expertiseIdentification: true,

    expertRecommendation: true,

    collaborationSuggestions: true,

    knowledgeGapAnalysis: true,

    participationPrediction: true,

    communityHealthPrediction: true,

    networkAnalysis: true,

    executiveInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    participationAnalysis: true,

    collaborationAnalysis: true,

    knowledgeContributionAnalysis: true,

    mentorEngagementAnalysis: true,

    eventParticipationAnalysis: true,

    expertiseCoverageAnalysis: true,

    organizationalNetworkAnalysis: true,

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

    innovationManagement: true,

    researchDomain: true,

    humanResourcesDomain: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    communityStandards: true,

    moderationWorkflow: true,

    roleBasedPermissions: true,

    knowledgeOwnership: true,

    auditTrail: true,

    enterpriseTaxonomy: true,

    participationGuidelines: true,

    continuousImprovement: true,

  },

};