/* =====================================================================
   Enterprise Assurance Intelligence Center (EAIC)
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Assurance Dashboard
===================================================================== */

export const assuranceDashboard: T.AssuranceDashboard = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-assurance-dashboard",

  code: "NICRG-RQA-AD-001",

  version: "1.0.0",

  badge: "Enterprise Assurance",

  title: "Enterprise Assurance Intelligence Center",

  description:
    "Executive assurance dashboard providing integrated governance, risk, quality, compliance, audit, resilience, and organizational assurance intelligence across the enterprise.",

  status: "Active",

  owner: "Chief Risk & Assurance Officer",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  refreshFrequency: "Real-Time",

  /* -----------------------------------------------------------------
     Executive Scorecards
  ----------------------------------------------------------------- */

  executiveMetrics: {

    enterpriseRiskIndex: true,

    enterpriseQualityIndex: true,

    enterpriseComplianceIndex: true,

    enterpriseControlEffectivenessIndex: true,

    enterpriseAuditAssuranceIndex: true,

    enterpriseResilienceIndex: true,

    governanceHealthIndex: true,

    organizationalAssuranceIndex: true,

    enterpriseMaturityIndex: true,

    executiveConfidenceScore: true,

  },

  /* -----------------------------------------------------------------
     Executive Widgets
  ----------------------------------------------------------------- */

  widgets: [

    "Enterprise Risk Heat Map",

    "Top Strategic Risks",

    "Risk Appetite Dashboard",

    "Key Risk Indicators",

    "Key Control Indicators",

    "Control Effectiveness",

    "Enterprise Quality Scorecard",

    "CAPA Performance",

    "Compliance Status",

    "Regulatory Obligations",

    "Internal Audit Progress",

    "Outstanding Audit Findings",

    "Issue Closure Performance",

    "Business Continuity Readiness",

    "Resilience Maturity",

    "Incident Trends",

    "Executive Assurance Summary",

    "AI Emerging Risk Intelligence",

    "Enterprise Governance Overview",

  ],

  /* -----------------------------------------------------------------
     Executive Alerts
  ----------------------------------------------------------------- */

  alerts: {

    criticalStrategicRisk: true,

    riskAppetiteExceeded: true,

    ineffectiveControls: true,

    criticalAuditFinding: true,

    overdueManagementAction: true,

    regulatoryComplianceFailure: true,

    majorQualityIssue: true,

    resilienceGapDetected: true,

    businessContinuityFailure: true,

    governanceException: true,

  },

  /* -----------------------------------------------------------------
     Executive Decisions
  ----------------------------------------------------------------- */

  executiveActions: {

    escalateRisk: true,

    approveRiskTreatment: true,

    initiateAudit: true,

    launchComplianceReview: true,

    initiateCorrectiveAction: true,

    activateBusinessContinuityPlan: true,

    notifyExecutiveCommittee: true,

    exportBoardReport: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    emergingRiskPrediction: true,

    controlWeaknessDetection: true,

    regulatoryChangeMonitoring: true,

    auditPriorityRecommendations: true,

    qualityTrendPrediction: true,

    resilienceForecasting: true,

    enterpriseScenarioSimulation: true,

    executiveDecisionSupport: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    enterpriseRiskAnalytics: true,

    governancePerformanceAnalytics: true,

    auditAnalytics: true,

    complianceAnalytics: true,

    resilienceAnalytics: true,

    qualityAnalytics: true,

    crossDomainAnalytics: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Cross-Domain Integration
  ----------------------------------------------------------------- */

  integrations: {

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    enterpriseRiskRegister: true,

    riskAssessment: true,

    riskTreatmentControls: true,

    qualityAssurance: true,

    complianceManagement: true,

    internalAudit: true,

    businessContinuityResilience: true,

    evidenceRepository: true,

    analyticsDomain: true,

    executiveIntelligencePanel: true,

  },

  /* -----------------------------------------------------------------
     Visualization
  ----------------------------------------------------------------- */

  visualization: {

    enterpriseScorecards: true,

    riskHeatMaps: true,

    assuranceHeatMaps: true,

    radarCharts: true,

    maturityModels: true,

    trendAnalysis: true,

    dependencyGraphs: true,

    drillDownAnalytics: true,

    boardPresentationMode: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    boardAccess: true,

    executiveAccess: true,

    auditCommitteeAccess: true,

    roleBasedPermissions: true,

    auditTrail: true,

    dashboardVersioning: true,

    automatedBoardReporting: true,

    continuousMonitoring: true,

  },

};