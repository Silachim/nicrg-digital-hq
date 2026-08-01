/* =====================================================================
   Enterprise Geospatial Intelligence Platform (EGIP)
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Geospatial & Spatial Analytics
===================================================================== */

export const geospatialSpatialAnalytics: T.GeospatialSpatialAnalytics = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-geospatial-spatial-analytics",

  code: "NICRG-GEO-001",

  version: "1.0.0",

  badge: "Geospatial Intelligence",

  title: "Enterprise Geospatial Intelligence Platform",

  description:
    "Enterprise platform for geographic intelligence, spatial analytics, GIS integration, remote sensing, service coverage analysis, environmental intelligence, and location-based decision support.",

  status: "Active",

  owner: "Chief Geospatial Intelligence Officer",

  enterpriseId: "NICRG",

  reportingPeriod: "2027",

  financialYear: "2027",

  reviewFrequency: "Continuous",

  /* -----------------------------------------------------------------
     Spatial Registry
  ----------------------------------------------------------------- */

  registry: [

    {

      id: "GEO-001",

      code: "SPATIAL-001",

      title: "Sample Spatial Layer",

      layerType: "Programme Coverage",

      geographicLevel: "National",

      coordinateSystem: "WGS84",

      owner: "",

      source: "",

      refreshFrequency: "Monthly",

      status: "Active",

      linkedProgrammes: [],

      linkedProjects: [],

      linkedEvidence: [],

      aiSummary: "",

      aiRecommendations: [],

      comments: "",

      lastUpdated: "",

    },

  ],

  /* -----------------------------------------------------------------
     Spatial Layers
  ----------------------------------------------------------------- */

  layerTypes: [

    "Programme Coverage",

    "Project Locations",

    "Beneficiary Distribution",

    "Infrastructure",

    "Health Facilities",

    "Education Facilities",

    "Risk Exposure",

    "Environmental",

    "Climate",

    "Administrative Boundaries",

    "Transportation",

    "Satellite Imagery",

    "Drone Imagery",

    "Custom",

  ],

  /* -----------------------------------------------------------------
     Enterprise Features
  ----------------------------------------------------------------- */

  features: {

    interactiveGIS: true,

    serviceCoverageAnalysis: true,

    hotspotDetection: true,

    clusterAnalysis: true,

    accessibilityAnalysis: true,

    catchmentAnalysis: true,

    routeOptimization: true,

    geofencing: true,

    spatialForecasting: true,

    fieldActivityTracking: true,

    remoteSensing: true,

    droneImagery: true,

    satelliteIntegration: true,

    environmentalMonitoring: true,

    climateOverlayAnalysis: true,

    infrastructureMapping: true,

    assetMapping: true,

  },

  /* -----------------------------------------------------------------
     Artificial Intelligence
  ----------------------------------------------------------------- */

  intelligence: {

    spatialPatternRecognition: true,

    hotspotPrediction: true,

    serviceGapDetection: true,

    routeOptimizationAI: true,

    environmentalRiskPrediction: true,

    landUseClassification: true,

    satelliteImageAnalysis: true,

    anomalyDetection: true,

  },

  /* -----------------------------------------------------------------
     Analytics
  ----------------------------------------------------------------- */

  analytics: {

    geographicCoverageIndex: true,

    accessibilityAnalytics: true,

    spatialTrendAnalysis: true,

    infrastructureAnalytics: true,

    serviceGapAnalytics: true,

    environmentalAnalytics: true,

    climateRiskAnalytics: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Enterprise Integration
  ----------------------------------------------------------------- */

  integrations: {

    enterpriseAnalyticsEngine: true,

    businessIntelligenceReporting: true,

    advancedAnalyticsDataScience: true,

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
     Visualization
  ----------------------------------------------------------------- */

  visualization: {

    interactiveMaps: true,

    heatMaps: true,

    choroplethMaps: true,

    densityMaps: true,

    satelliteMaps: true,

    terrainMaps: true,

    dashboardWidgets: true,

    executivePresentationMode: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    geospatialStandards: true,

    coordinateReferenceManagement: true,

    metadataManagement: true,

    roleBasedAccess: true,

    auditTrail: true,

    versionControl: true,

    enterpriseCompliance: true,

    continuousMonitoring: true,

  },

};