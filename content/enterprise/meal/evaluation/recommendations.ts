/* =====================================================================
   Enterprise Recommendation Management
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Recommendation Management System
===================================================================== */

export const recommendations: T.Recommendations = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-recommendations",

  code: "NICRG-MEAL-REC-001",

  version: "1.0.0",

  badge: "Recommendations",

  title: "Enterprise Recommendation Management System",

  description:
    "Enterprise framework for managing evaluation recommendations, institutional improvement actions, implementation progress, verification, and organizational learning across the NICRG platform.",

  status: "Active",

  owner: "Enterprise Evaluation Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Monthly",

  /* -----------------------------------------------------------------
     Recommendation Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "REC-001",

      code: "RECOMMENDATION-001",

      title: "Sample Recommendation",

      description:
        "Illustrative recommendation demonstrating enterprise recommendation management.",

      linkedEvaluation: "EV-001",

      linkedReport: "ER-001",

      linkedFindings: [],

      category: "Strategic",

      priority: "High",

      riskLevel: "Moderate",

      organizationalLevel: "Enterprise",

      strategicObjectiveId: "SO-001",

      relatedIndicators: [

        "PI-001",

      ],

      programmeId: "",

      projectId: "",

      grantId: "",

      responsibleOffice:

        "Enterprise Strategy Office",

      accountableOwner: "",

      implementationLead: "",

      dueDate: "",

      expectedCompletionDate: "",

      estimatedBudget: 0,

      requiredResources: [],

      dependencies: [],

      approvalStatus: "Pending",

      implementationStatus: "Not Started",

      implementationProgress: 0,

      verificationStatus: "Pending",

      expectedBenefits: [

        "Improved organizational performance",

      ],

      supportingEvidence: [],

      executiveVisibility: true,

      aiImplementationInsights: [],

      lessonsCaptured: [],

      lastUpdated: "",

      remarks: "",

    },

  ],

  /* -----------------------------------------------------------------
     Categories
  ----------------------------------------------------------------- */

  categories: [

    "Strategic",

    "Operational",

    "Policy",

    "Governance",

    "Financial",

    "Technology",

    "Human Resources",

    "Research",

    "Programme",

    "Project",

    "Grant",

    "Quality Improvement",

    "Risk Mitigation",

    "Capacity Development",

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
     Approval Status
  ----------------------------------------------------------------- */

  approvalStatuses: [

    "Pending",

    "Approved",

    "Rejected",

    "Deferred",

  ],

  /* -----------------------------------------------------------------
     Implementation Status
  ----------------------------------------------------------------- */

  implementationStatuses: [

    "Not Started",

    "Planned",

    "In Progress",

    "Completed",

    "Cancelled",

    "Deferred",

  ],

  /* -----------------------------------------------------------------
     Verification Status
  ----------------------------------------------------------------- */

  verificationStatuses: [

    "Pending",

    "Under Review",

    "Verified",

    "Rejected",

  ],

  /* -----------------------------------------------------------------
     Recommendation Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    aiImplementationSupport: true,

    automaticPrioritization: true,

    recommendationClustering: true,

    duplicateDetection: true,

    benefitTracking: true,

    impactForecasting: true,

    recurringIssueDetection: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    implementationRate: true,

    overdueRecommendations: true,

    recommendationAging: true,

    benefitRealization: true,

    crossEvaluationAnalysis: true,

    executiveScorecards: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    evaluationRegistry: true,

    evaluationReports: true,

    managementResponse: true,

    followUpTracking: true,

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

    roleBasedAssignments: true,

    approvalWorkflow: true,

    auditTrail: true,

    evidenceRequired: true,

    executiveEscalation: true,

    continuousImprovement: true,

  },

};