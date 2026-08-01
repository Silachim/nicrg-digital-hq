/* =====================================================================
   Enterprise Internal Audit Management System (EIAMS)
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Internal Audit
===================================================================== */

export const internalAudit: T.InternalAudit = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-internal-audit",

  code: "NICRG-RQA-IA-001",

  version: "1.0.0",

  badge: "Internal Audit",

  title: "Enterprise Internal Audit Management System",

  description:
    "Enterprise framework for planning, executing, reporting, monitoring, and governing risk-based internal audits across the organization.",

  status: "Active",

  owner: "Chief Audit Executive",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Audit Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "AUD-001",

      code: "AUDIT-001",

      title: "Sample Internal Audit",

      description:
        "Illustrative enterprise audit engagement.",

      auditType: "Risk-Based",

      auditArea: "Programme Management",

      auditUniverse: "Enterprise",

      engagementLead: "",

      auditTeam: [],

      planningDate: "",

      fieldworkStart: "",

      fieldworkEnd: "",

      reportDate: "",

      assuranceLevel: "Reasonable",

      overallOpinion: "Satisfactory",

      auditRating: "Moderate",

      objectives: [],

      scope: [],

      risksReviewed: [],

      controlsReviewed: [],

      workpapers: [],

      evidence: [],

      findings: [],

      recommendations: [],

      managementResponses: [],

      agreedActions: [],

      followUpReviews: [],

      issueClosureStatus: "Open",

      independenceConfirmed: true,

      conflictOfInterestDeclared: false,

      aiSummary: "",

      aiRecommendations: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Audit Types
  ----------------------------------------------------------------- */

  auditTypes: [

    "Risk-Based",

    "Operational",

    "Financial",

    "Compliance",

    "Information Technology",

    "Cybersecurity",

    "Performance",

    "Quality",

    "Grant",

    "Programme",

    "Project",

    "Follow-Up",

    "Investigative",

  ],

  /* -----------------------------------------------------------------
     Assurance Levels
  ----------------------------------------------------------------- */

  assuranceLevels: [

    "Reasonable",

    "Limited",

    "Advisory",

    "Consulting",

  ],

  /* -----------------------------------------------------------------
     Audit Ratings
  ----------------------------------------------------------------- */

  auditRatings: [

    "Strong",

    "Satisfactory",

    "Moderate",

    "Weak",

    "Unsatisfactory",

  ],

  /* -----------------------------------------------------------------
     Issue Status
  ----------------------------------------------------------------- */

  issueStatuses: [

    "Open",

    "In Progress",

    "Implemented",

    "Verified",

    "Closed",

    "Overdue",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    auditUniverseManagement: true,

    annualAuditPlanning: true,

    engagementManagement: true,

    workpaperManagement: true,

    evidenceManagement: true,

    findingsManagement: true,

    recommendationTracking: true,

    managementActionTracking: true,

    followUpAudits: true,

    continuousAuditing: true,

    auditorIndependenceManagement: true,

    qualityAssuranceReview: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    auditRiskPrioritization: true,

    anomalyDetection: true,

    intelligentSampling: true,

    controlWeaknessDetection: true,

    findingClassification: true,

    recommendationGeneration: true,

    overdueActionPrediction: true,

    executiveAuditInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    auditPlanCompletion: true,

    findingsAnalysis: true,

    recommendationImplementationRate: true,

    issueClosurePerformance: true,

    auditCoverage: true,

    assuranceTrendAnalysis: true,

    enterpriseControlHealth: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    enterpriseRiskRegister: true,

    riskAssessment: true,

    riskTreatmentControls: true,

    qualityAssurance: true,

    complianceManagement: true,

    businessContinuity: true,

    learningDomain: true,

    executiveDashboard: true,

    analyticsDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    iiaStandardsAlignment: true,

    independenceProtection: true,

    auditCommitteeOversight: true,

    qualityAssessmentProgram: true,

    auditTrail: true,

    versionControl: true,

    boardReporting: true,

    continuousImprovement: true,

  },

};