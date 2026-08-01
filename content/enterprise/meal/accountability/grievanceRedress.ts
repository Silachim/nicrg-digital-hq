/* =====================================================================
   Enterprise Grievance Redress Framework
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Grievance Redress
===================================================================== */

export const grievanceRedress: T.GrievanceRedress = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-grievance-redress",

  code: "NICRG-MEAL-GRM-001",

  version: "1.0.0",

  badge: "Grievance Redress",

  title: "Enterprise Grievance Redress Framework",

  description:
    "Enterprise framework for managing formal grievances, dispute resolution, mediation, appeals, hearings, adjudication, and governance accountability across the institution.",

  status: "Active",

  owner: "Enterprise Accountability Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Grievance Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "GR-001",

      caseNumber: "NICRG-GR-0001",

      version: "1.0",

      title: "Sample Formal Grievance",

      description:
        "Illustrative grievance demonstrating enterprise redress management.",

      stakeholderId: "STK-001",

      organizationalLevel: "Enterprise",

      grievanceCategory: "Research Ethics",

      grievanceSeverity: "High",

      grievancePriority: "High",

      relatedComplaintId: "",

      relatedProgrammeId: "",

      relatedProjectId: "",

      relatedGrantId: "",

      submittedDate: "",

      assignedOffice: "Enterprise Accountability Office",

      caseManager: "",

      mediationRequired: true,

      mediationOutcome: "",

      hearingRequired: false,

      hearingDate: "",

      hearingPanel: [],

      investigationRequired: true,

      investigationStatus: "Pending",

      findings: [],

      decisions: [],

      correctiveActions: [],

      appealAllowed: true,

      appealSubmitted: false,

      appealDecision: "",

      finalResolution: "",

      closureStatus: "Open",

      verificationCompleted: false,

      executiveReviewRequired: false,

      legalReviewRequired: false,

      supportingEvidence: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Categories
  ----------------------------------------------------------------- */

  grievanceCategories: [

    "Research Ethics",

    "Safeguarding",

    "Human Resources",

    "Workplace Conduct",

    "Discrimination",

    "Harassment",

    "Whistleblowing",

    "Procurement",

    "Governance",

    "Financial",

    "Academic",

    "Community",

    "Environmental",

    "Policy",

    "Other",

  ],

  /* -----------------------------------------------------------------
     Severity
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

    "In Progress",

    "Under Review",

    "Completed",

  ],

  /* -----------------------------------------------------------------
     Closure Status
  ----------------------------------------------------------------- */

  closureStatuses: [

    "Open",

    "Resolved",

    "Closed",

    "Appealed",

    "Reopened",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    mediationManagement: true,

    hearingManagement: true,

    appealManagement: true,

    investigationWorkflow: true,

    decisionManagement: true,

    legalReview: true,

    executiveOversight: true,

    independentVerification: true,

  },

  /* -----------------------------------------------------------------
     Governance Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    aiRiskAssessment: true,

    caseComplexityScoring: true,

    precedentMatching: true,

    recurringIssueDetection: true,

    governanceTrendAnalysis: true,

    executiveAlerts: true,

    policyGapDetection: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    grievanceVolume: true,

    resolutionRate: true,

    appealRate: true,

    mediationSuccessRate: true,

    hearingStatistics: true,

    governancePerformance: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    stakeholderRegistry: true,

    complaintsManagement: true,

    feedbackManagement: true,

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

    dueProcess: true,

    proceduralFairness: true,

    confidentiality: true,

    roleBasedAccess: true,

    auditTrail: true,

    evidenceRetention: true,

    legalCompliance: true,

    executiveReporting: true,

  },

};