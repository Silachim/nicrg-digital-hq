/* =====================================================================
   Enterprise Analytics Domain
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

import { enterpriseAnalyticsEngine } from "./enterpriseAnalyticsEngine";
import { businessIntelligenceReporting } from "./businessIntelligenceReporting";
import { advancedAnalyticsDataScience } from "./advancedAnalyticsDataScience";
import { geospatialSpatialAnalytics } from "./geospatialSpatialAnalytics";
import { aiDecisionIntelligence } from "./aiDecisionIntelligence";

/* =====================================================================
   Enterprise Metrics & KPI Catalog
===================================================================== */

const enterpriseMetricsCatalog = {

  enabled: true,

  description:
    "Authoritative enterprise catalog governing KPIs, indicators, metrics, formulas, thresholds, ownership, and calculation standards.",

  capabilities: {

    enterpriseKPIRegistry: true,

    indicatorRegistry: true,

    metricDefinitions: true,

    formulaManagement: true,

    calculationRules: true,

    dimensionsHierarchies: true,

    baselineManagement: true,

    targetManagement: true,

    thresholdManagement: true,

    benchmarkManagement: true,

    metricOwnership: true,

    certificationWorkflow: true,

    semanticLayer: true,

    metricLineage: true,

    versionControl: true,

    auditTrail: true,

  },

};

/* =====================================================================
   Enterprise Analytics Domain
===================================================================== */

export const analyticsDomain: T.AnalyticsDomain = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-analytics-domain",

  code: "NICRG-ANALYTICS-001",

  version: "1.0.0",

  badge: "Analytics",

  title: "Enterprise Analytics Domain",

  description:
    "Enterprise platform delivering analytics, business intelligence, data science, geospatial intelligence, AI decision support, and governed enterprise metrics.",

  status: "Active",

  owner: "Chief Data & Analytics Officer",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Components
  ----------------------------------------------------------------- */

  components: {

    enterpriseAnalyticsEngine,

    businessIntelligenceReporting,

    advancedAnalyticsDataScience,

    geospatialSpatialAnalytics,

    aiDecisionIntelligence,

  },

  /* -----------------------------------------------------------------
     Enterprise Metrics Catalog
  ----------------------------------------------------------------- */

  metricsCatalog: enterpriseMetricsCatalog,

  /* -----------------------------------------------------------------
     Enterprise Services
  ----------------------------------------------------------------- */

  services: {

    enterpriseAnalytics: true,

    enterpriseBusinessIntelligence: true,

    enterpriseReporting: true,

    advancedAnalytics: true,

    predictiveAnalytics: true,

    prescriptiveAnalytics: true,

    geospatialIntelligence: true,

    aiDecisionSupport: true,

    enterpriseMetricsManagement: true,

    semanticMetricsLayer: true,

    executiveDecisionSupport: true,

    boardAnalytics: true,

    enterpriseForecasting: true,

    optimizationServices: true,

  },

  /* -----------------------------------------------------------------
     Supported Scope
  ----------------------------------------------------------------- */

  supportedScope: [

    "Enterprise",

    "Division",

    "Department",

    "Programme",

    "Project",

    "Grant",

    "Research",

    "Country Office",

    "Regional Office",

  ],

  /* -----------------------------------------------------------------
     Reporting Outputs
  ----------------------------------------------------------------- */

  reportingOutputs: [

    "Executive Dashboard",

    "Board Analytics Report",

    "Enterprise KPI Report",

    "Predictive Analytics Report",

    "Strategic Intelligence Report",

    "Geospatial Intelligence Report",

    "AI Decision Brief",

    "Performance Benchmark Report",

    "Scenario Analysis Report",

    "Executive Intelligence Summary",

  ],

  /* -----------------------------------------------------------------
     Cross-Domain Integration
  ----------------------------------------------------------------- */

  integrations: {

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

    enterpriseAnalyticsFramework: true,

    metricsGovernance: true,

    dataLineage: true,

    roleBasedAccess: true,

    auditTrail: true,

    versionControl: true,

    certifiedMetrics: true,

    continuousMonitoring: true,

    continuousImprovement: true,

  },

};