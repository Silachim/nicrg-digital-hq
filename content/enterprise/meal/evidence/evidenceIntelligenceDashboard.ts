/* =====================================================================
   Enterprise Evidence Intelligence Center (EEIC)
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Evidence Intelligence Dashboard
===================================================================== */

export const evidenceIntelligenceDashboard: T.EvidenceIntelligenceDashboard = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-evidence-intelligence-dashboard",

  code: "NICRG-EEMS-EID-001",

  version: "1.0.0",

  badge: "Evidence Intelligence",

  title: "Enterprise Evidence Intelligence Center",

  description:
    "Executive dashboard providing enterprise-wide visibility into evidence readiness, quality, verification, utilization, governance, and organizational evidence intelligence.",

  status: "Active",

  owner: "Chief Evidence Officer",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  refreshFrequency: "Real-Time",

  /* -----------------------------------------------------------------
     Executive Indices
  ----------------------------------------------------------------- */

  executiveMetrics: {

    enterpriseEvidenceReadinessIndex: true,

    enterpriseEvidenceQualityIndex: true,

    enterpriseVerificationIndex: true,

    enterpriseCoverageIndex: true,

    enterpriseEvidenceIntegrityIndex: true,

    enterpriseEvidenceAccessibilityIndex: true,

    enterpriseAssetUtilizationIndex: true,

    executiveEvidenceConfidenceScore: true,

  },

  /* -----------------------------------------------------------------
     Dashboard Widgets
  ----------------------------------------------------------------- */

  widgets: [

    "Evidence Readiness",

    "Evidence Quality",

    "Verification Status",

    "Coverage by Programme",

    "Coverage by Project",

    "Coverage by Indicator",

    "Coverage by Department",

    "Evidence Gap Heat Map",

    "Evidence Risk Heat Map",

    "Repository Growth",

    "Storage Utilization",

    "Digital Asset Utilization",

    "Missing Evidence",

    "Expiring Evidence",

    "Evidence Approval Queue",

    "Chain of Custody Status",

    "Executive Evidence Summary",

    "AI Evidence Intelligence",

  ],

  /* -----------------------------------------------------------------
     Executive Alerts
  ----------------------------------------------------------------- */

  alerts: {

    missingCriticalEvidence: true,

    overdueVerification: true,

    lowQualityEvidence: true,

    duplicateEvidenceDetected: true,

    expiredConsent: true,

    expiredLicense: true,

    retentionDeadlineReached: true,

    chainOfCustodyBroken: true,

    evidenceIntegrityFailure: true,

    executiveAttentionRequired: true,

  },

  /* -----------------------------------------------------------------
     AI Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    evidenceGapDetection: true,

    readinessPrediction: true,

    evidenceRiskPrediction: true,

    duplicatePatternAnalysis: true,

    semanticEvidenceDiscovery: true,

    missingMetadataDetection: true,

    evidenceRecommendationEngine: true,

    executiveDecisionSupport: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    evidenceGrowthAnalytics: true,

    evidenceQualityAnalytics: true,

    verificationPerformanceAnalytics: true,

    assetReuseAnalytics: true,

    storageAnalytics: true,

    organizationalEvidenceHealth: true,

    crossDomainEvidenceAnalytics: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Cross-Domain Integration
  ----------------------------------------------------------------- */

  integrations: {

    evidenceRepository: true,

    evidenceVerification: true,

    evidenceQualityManagement: true,

    digitalAssetManagement: true,

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    riskQualityAssuranceDomain: true,

    researchDomain: true,

    analyticsDomain: true,

    executiveDashboard: true,

    executiveIntelligencePanel: true,

  },

  /* -----------------------------------------------------------------
     Executive Decisions
  ----------------------------------------------------------------- */

  executiveActions: {

    requestEvidence: true,

    initiateVerification: true,

    approveEvidence: true,

    rejectEvidence: true,

    triggerQualityReview: true,

    initiateAudit: true,

    escalateEvidenceGap: true,

    exportExecutiveReport: true,

  },

  /* -----------------------------------------------------------------
     Visualization
  ----------------------------------------------------------------- */

  visualization: {

    executiveScorecards: true,

    readinessHeatMaps: true,

    qualityHeatMaps: true,

    coverageMaps: true,

    trendCharts: true,

    drillDownAnalytics: true,

    geographicVisualization: true,

    boardPresentationMode: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    boardAccess: true,

    executiveAccess: true,

    roleBasedPermissions: true,

    auditTrail: true,

    dashboardVersioning: true,

    automatedReporting: true,

    continuousMonitoring: true,

  },

};