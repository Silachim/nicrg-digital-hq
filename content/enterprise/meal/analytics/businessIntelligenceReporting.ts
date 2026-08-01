/* =====================================================================
   Enterprise Business Intelligence & Reporting Platform (EBIRP)
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Business Intelligence & Reporting
===================================================================== */

export const businessIntelligenceReporting: T.BusinessIntelligenceReporting = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-business-intelligence-reporting",

  code: "NICRG-BI-001",

  version: "1.0.0",

  badge: "Business Intelligence",

  title: "Enterprise Business Intelligence & Reporting Platform",

  description:
    "Enterprise reporting platform providing dashboards, scorecards, executive intelligence, board reporting, donor reporting, regulatory reporting, and self-service analytics across the organization.",

  status: "Active",

  owner: "Chief Data & Analytics Officer",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  refreshFrequency: "Real-Time",

  /* -----------------------------------------------------------------
     Report Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "REPORT-001",

      code: "BI-001",

      title: "Executive Performance Dashboard",

      reportType: "Executive",

      audience: "Executive Leadership",

      frequency: "Monthly",

      deliveryMethod: "Dashboard",

      format: "Interactive",

      owner: "",

      generatedDate: "",

      nextGenerationDate: "",

      status: "Active",

      linkedDomains: [],

      linkedKPIs: [],

      aiNarrative: "",

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Report Types
  ----------------------------------------------------------------- */

  reportTypes: [

    "Executive",

    "Board",

    "Operational",

    "Programme",

    "Project",

    "Grant",

    "Donor",

    "Regulatory",

    "Financial",

    "Monitoring",

    "Evaluation",

    "Risk",

    "Compliance",

    "Research",

    "Custom",

  ],

  /* -----------------------------------------------------------------
     Delivery Channels
  ----------------------------------------------------------------- */

  deliveryChannels: [

    "Interactive Dashboard",

    "PDF",

    "Excel",

    "PowerPoint",

    "CSV",

    "Email",

    "API",

    "Mobile",

    "Scheduled Distribution",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    executiveDashboards: true,

    boardScorecards: true,

    donorReporting: true,

    regulatoryReporting: true,

    grantReporting: true,

    selfServiceReporting: true,

    reportScheduling: true,

    reportSubscriptions: true,

    reportTemplates: true,

    drillDownReporting: true,

    drillThroughReporting: true,

    reportCatalog: true,

    multilingualReporting: true,

    pixelPerfectExports: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    naturalLanguageNarratives: true,

    automatedExecutiveSummaries: true,

    reportRecommendations: true,

    anomalyHighlighting: true,

    trendCommentary: true,

    intelligentVisualSelection: true,

    executiveDecisionSupport: true,

    conversationalReporting: true,

  },

  /* -----------------------------------------------------------------
     Visualization
  ----------------------------------------------------------------- */

  visualization: {

    scorecards: true,

    dashboards: true,

    charts: true,

    heatMaps: true,

    maps: true,

    trendLines: true,

    KPIWidgets: true,

    boardPresentationMode: true,

  },

  /* -----------------------------------------------------------------
     Enterprise Integration
  ----------------------------------------------------------------- */

  integrations: {

    enterpriseAnalyticsEngine: true,

    planningDomain: true,

    monitoringDomain: true,

    evaluationDomain: true,

    accountabilityDomain: true,

    learningDomain: true,

    riskQualityAssuranceDomain: true,

    evidenceRepositoryDomain: true,

    executiveDashboard: true,

    executiveIntelligencePanel: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    reportApprovalWorkflow: true,

    roleBasedAccess: true,

    reportVersionControl: true,

    auditTrail: true,

    certifiedReports: true,

    enterpriseReportingStandards: true,

    continuousMonitoring: true,

    complianceSupport: true,

  },

};