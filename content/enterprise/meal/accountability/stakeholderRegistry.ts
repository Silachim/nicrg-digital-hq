/* =====================================================================
   Enterprise Stakeholder Intelligence Registry
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Stakeholder Registry
===================================================================== */

export const stakeholderRegistry: T.StakeholderRegistry = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-stakeholder-registry",

  code: "NICRG-MEAL-SR-001",

  version: "1.0.0",

  badge: "Stakeholders",

  title: "Enterprise Stakeholder Intelligence Registry",

  description:
    "Central enterprise registry for managing stakeholder profiles, relationships, engagement history, accountability responsibilities, communication preferences, partnerships, and institutional trust across the NICRG ecosystem.",

  status: "Active",

  owner: "Enterprise Accountability Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Stakeholder Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "STK-001",

      code: "STAKEHOLDER-001",

      organizationName: "",

      stakeholderName: "",

      stakeholderType: "Donor",

      organizationalLevel: "Enterprise",

      relationshipCategory: "Strategic Partner",

      engagementLevel: "High",

      influenceLevel: "High",

      interestLevel: "High",

      communicationPreference: "Email",

      preferredLanguage: "English",

      geographicCoverage: "",

      sectors: [],

      strategicObjectives: [

        "SO-001",

      ],

      linkedProgrammes: [],

      linkedProjects: [],

      linkedGrants: [],

      activePartnership: false,

      partnershipStartDate: "",

      partnershipEndDate: "",

      satisfactionScore: 0,

      trustScore: 0,

      engagementHistory: [],

      communicationHistory: [],

      notes: "",

      status: "Active",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Stakeholder Types
  ----------------------------------------------------------------- */

  stakeholderTypes: [

    "Community",

    "Beneficiary",

    "Donor",

    "Government",

    "Regulator",

    "Board",

    "Executive",

    "Employee",

    "Volunteer",

    "Research Partner",

    "Academic Institution",

    "Private Sector",

    "Civil Society",

    "Media",

    "Development Partner",

    "Consultant",

    "Vendor",

    "General Public",

  ],

  /* -----------------------------------------------------------------
     Relationship Categories
  ----------------------------------------------------------------- */

  relationshipCategories: [

    "Strategic Partner",

    "Funding Partner",

    "Implementation Partner",

    "Regulatory",

    "Governance",

    "Research Collaboration",

    "Service Provider",

    "Community Partner",

    "Public Engagement",

  ],

  /* -----------------------------------------------------------------
     Engagement Levels
  ----------------------------------------------------------------- */

  engagementLevels: [

    "Very High",

    "High",

    "Moderate",

    "Low",

    "Minimal",

  ],

  /* -----------------------------------------------------------------
     Communication Channels
  ----------------------------------------------------------------- */

  communicationChannels: [

    "Email",

    "Phone",

    "SMS",

    "WhatsApp",

    "Meeting",

    "Virtual Meeting",

    "Letter",

    "Portal",

    "Social Media",

  ],

  /* -----------------------------------------------------------------
     Enterprise Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    stakeholderSegmentation: true,

    influenceInterestMatrix: true,

    trustMonitoring: true,

    satisfactionMonitoring: true,

    communicationTracking: true,

    partnershipLifecycleManagement: true,

    aiRelationshipInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    stakeholderDistribution: true,

    engagementAnalysis: true,

    satisfactionAnalysis: true,

    trustAnalysis: true,

    partnershipAnalysis: true,

    executiveStakeholderDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    feedbackManagement: true,

    complaintsManagement: true,

    grievanceRedress: true,

    citizenEngagement: true,

    satisfactionMeasurement: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedRegistry: true,

    roleBasedAccess: true,

    privacyProtection: true,

    consentManagement: true,

    auditTrail: true,

    versionControl: true,

    enterpriseReporting: true,

  },

};