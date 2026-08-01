/* =====================================================================
   Enterprise Complaints & Case Management System
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Complaints Management
===================================================================== */

export const complaintsManagement: T.ComplaintsManagement = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-complaints-management",

  code: "NICRG-MEAL-CM-001",

  version: "1.0.0",

  badge: "Complaints",

  title: "Enterprise Complaints & Case Management System",

  description:
    "Enterprise framework for receiving, investigating, resolving, escalating, and learning from complaints across all organizational operations while ensuring accountability, transparency, fairness, and regulatory compliance.",

  status: "Active",

  owner: "Enterprise Accountability Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Complaint Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "CASE-001",

      caseNumber: "NICRG-COMP-0001",

      version: "1.0",

      title: "Sample Complaint",

      description:
        "Illustrative complaint demonstrating enterprise case management.",

      stakeholderId: "STK-001",

      complaintCategory: "Service Delivery",

      complaintSeverity: "Medium",

      complaintPriority: "Medium",

      complaintSource: "Portal",

      submissionType: "Identified",

      incidentDate: "",

      incidentLocation: "",

      organizationalLevel: "Programme",

      relatedProgrammeId: "",

      relatedProjectId: "",

      relatedGrantId: "",

      relatedActivityId: "",

      assignedOffice:

        "Enterprise Accountability Office",

      assignedInvestigator: "",

      investigationStatus: "Pending",

      investigationStartDate: "",

      investigationCompletionDate: "",

      evidence: [],

      witnessStatements: [],

      rootCause: "",

      correctiveActions: [],

      preventiveActions: [],

      legalImplications: false,

      regulatoryImplications: false,

      appealSubmitted: false,

      appealStatus: "Not Applicable",

      slaTargetDate: "",

      resolutionDate: "",

      resolutionSummary: "",

      stakeholderSatisfied: false,

      closureStatus: "Open",

      verificationCompleted: false,

      aiRiskScore: 0,

      aiCategory: "",

      aiSummary: "",

      linkedRisks: [],

      linkedRecommendations: [],

      linkedLearningAssets: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Complaint Categories
  ----------------------------------------------------------------- */

  complaintCategories: [

    "Service Delivery",

    "Programme Implementation",

    "Financial",

    "Procurement",

    "Human Resources",

    "Safeguarding",

    "Fraud",

    "Corruption",

    "Ethics",

    "Discrimination",

    "Harassment",

    "Research",

    "Technology",

    "Data Privacy",

    "Environmental",

    "Other",

  ],

  /* -----------------------------------------------------------------
     Severity Levels
  ----------------------------------------------------------------- */

  severities: [

    "Critical",

    "High",

    "Medium",

    "Low",

  ],

  /* -----------------------------------------------------------------
     Investigation Status
  ----------------------------------------------------------------- */

  investigationStatuses: [

    "Pending",

    "Assigned",

    "Under Investigation",

    "Awaiting Information",

    "Resolved",

    "Closed",

    "Escalated",

  ],

  /* -----------------------------------------------------------------
     Appeal Status
  ----------------------------------------------------------------- */

  appealStatuses: [

    "Not Applicable",

    "Pending",

    "Accepted",

    "Rejected",

    "Resolved",

  ],

  /* -----------------------------------------------------------------
     Closure Status
  ----------------------------------------------------------------- */

  closureStatuses: [

    "Open",

    "Resolved",

    "Closed",

    "Reopened",

  ],

  /* -----------------------------------------------------------------
     Case Management Features
  ----------------------------------------------------------------- */

  caseManagement: {

    workflowManagement: true,

    investigationManagement: true,

    evidenceManagement: true,

    slaMonitoring: true,

    escalationWorkflow: true,

    appealManagement: true,

    stakeholderNotification: true,

    closureVerification: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    automaticCategorization: true,

    severityPrediction: true,

    riskScoring: true,

    duplicateDetection: true,

    rootCauseSuggestions: true,

    trendAnalysis: true,

    executiveAlerts: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    complaintVolume: true,

    resolutionTime: true,

    slaCompliance: true,

    recurringIssues: true,

    rootCauseAnalysis: true,

    stakeholderSatisfaction: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    stakeholderRegistry: true,

    feedbackManagement: true,

    grievanceRedress: true,

    riskQualityDomain: true,

    learningDomain: true,

    evidenceRepository: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    confidentiality: true,

    roleBasedAccess: true,

    auditTrail: true,

    evidenceRetention: true,

    legalCompliance: true,

    regulatoryCompliance: true,

    executiveOversight: true,

    continuousImprovement: true,

  },

};