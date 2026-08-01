/* =====================================================================
   Enterprise Risk Treatment & Controls Framework
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Risk Treatment & Controls
===================================================================== */

export const riskTreatmentControls: T.RiskTreatmentControls = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-risk-treatment-controls",

  code: "NICRG-RQA-RTC-001",

  version: "1.0.0",

  badge: "Risk Treatment & Controls",

  title: "Enterprise Risk Treatment & Controls Framework",

  description:
    "Enterprise framework for planning, implementing, monitoring, testing, and continuously improving risk treatment actions and internal controls across the organization.",

  status: "Active",

  owner: "Enterprise Risk Office",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Treatment Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "RTC-001",

      code: "TREATMENT-001",

      riskId: "ER-001",

      assessmentId: "RA-001",

      title: "Sample Risk Treatment Plan",

      description:
        "Illustrative enterprise risk treatment record.",

      treatmentStrategy: "Mitigate",

      treatmentObjective: "",

      treatmentOwner: "",

      treatmentTeam: [],

      targetCompletionDate: "",

      implementationStatus: "Planning",

      progressPercentage: 0,

      expectedResidualRisk: 0,

      actualResidualRisk: 0,

      controls: [],

      keyControlIndicators: [],

      testingSchedule: [],

      testingResults: [],

      remediationActions: [],

      linkedAudits: [],

      linkedComplianceRequirements: [],

      linkedEvidence: [],

      aiRecommendations: [],

      aiSummary: "",

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Treatment Strategies
  ----------------------------------------------------------------- */

  treatmentStrategies: [

    "Accept",

    "Avoid",

    "Mitigate",

    "Transfer",

    "Share",

    "Exploit",

  ],

  /* -----------------------------------------------------------------
     Control Types
  ----------------------------------------------------------------- */

  controlTypes: [

    "Preventive",

    "Detective",

    "Corrective",

    "Compensating",

    "Directive",

    "Administrative",

    "Technical",

    "Physical",

  ],

  /* -----------------------------------------------------------------
     Implementation Status
  ----------------------------------------------------------------- */

  implementationStatuses: [

    "Planning",

    "In Progress",

    "Completed",

    "Delayed",

    "Cancelled",

  ],

  /* -----------------------------------------------------------------
     Control Effectiveness
  ----------------------------------------------------------------- */

  effectivenessLevels: [

    "Ineffective",

    "Needs Improvement",

    "Partially Effective",

    "Effective",

    "Highly Effective",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    treatmentPlanning: true,

    controlManagement: true,

    controlOwnership: true,

    controlTesting: true,

    remediationTracking: true,

    keyControlIndicators: true,

    controlMaturityAssessment: true,

    residualRiskCalculation: true,

    automatedNotifications: true,

    escalationWorkflow: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    treatmentRecommendation: true,

    controlOptimization: true,

    effectivenessPrediction: true,

    remediationPrioritization: true,

    anomalyDetection: true,

    emergingControlGapDetection: true,

    predictiveResidualRisk: true,

    executiveInsights: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    treatmentPerformance: true,

    controlCoverage: true,

    controlEffectiveness: true,

    remediationProgress: true,

    residualRiskTrend: true,

    maturityAssessment: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Integration
  ----------------------------------------------------------------- */

  integrations: {

    enterpriseRiskRegister: true,

    riskAssessment: true,

    qualityAssurance: true,

    complianceManagement: true,

    internalAudit: true,

    businessContinuity: true,

    analyticsDashboard: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    treatmentApprovalWorkflow: true,

    controlReviewSchedule: true,

    segregationOfDuties: true,

    auditTrail: true,

    versionControl: true,

    enterpriseControlStandards: true,

    boardReporting: true,

    continuousImprovement: true,

  },

};