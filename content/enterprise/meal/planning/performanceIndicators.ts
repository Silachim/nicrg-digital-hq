/* =====================================================================
   Enterprise Performance Indicators
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Performance Indicator Registry
===================================================================== */

export const performanceIndicators: T.PerformanceIndicators = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-performance-indicators",

  code: "NICRG-MEAL-PI-001",

  version: "1.0.0",

  badge: "Performance Indicators",

  title: "NICRG Enterprise Performance Indicator Registry",

  description:
    "The Enterprise Performance Indicator Registry serves as the authoritative source for all institutional indicators, KPIs, outputs, outcomes, and impact measures used throughout the NICRG platform.",

  status: "Active",

  owner: "Enterprise MEAL Office",

  reportingPeriod: "2027",

  financialYear: "2027",

  enterpriseId: "NICRG",

  reviewFrequency: "Annual",

  /* -----------------------------------------------------------------
     Indicator Categories
  ----------------------------------------------------------------- */

  categories: [

    "Input",

    "Activity",

    "Output",

    "Outcome",

    "Impact",

    "Key Performance Indicator",

  ],

  /* -----------------------------------------------------------------
     Organizational Levels
  ----------------------------------------------------------------- */

  organizationalLevels: [

    "Enterprise",

    "Cluster",

    "Department",

    "Programme",

    "Project",

    "Grant",

  ],

  /* -----------------------------------------------------------------
     Indicators
  ----------------------------------------------------------------- */

  indicators: [

    {

      id: "PI-001",

      code: "RES-001",

      title: "Peer-Reviewed Publications",

      description:
        "Total number of peer-reviewed scholarly publications produced during the reporting period.",

      category: "Output",

      organizationalLevel: "Enterprise",

      strategicObjective: "SO-001",

      resultsFrameworkReference: "SR-001",

      logicalFrameworkReference: "Output",

      unitOfMeasure: "Publications",

      calculationMethod:
        "Count of accepted peer-reviewed publications within the reporting period.",

      baseline: 0,

      target: 0,

      currentValue: 0,

      reportingFrequency: "Quarterly",

      dataSource: "Research Management System",

      collectionMethod: "Automated",

      responsibleOffice:
        "Office of Research & Innovation",

      dashboardVisible: true,

      qualityAssuranceRequired: true,

      sdgs: [

        "SDG 4",

        "SDG 9",

      ],

    },

    {

      id: "PI-002",

      code: "CAP-001",

      title: "Researchers Trained",

      description:
        "Number of researchers participating in institutional capacity-building programmes.",

      category: "Outcome",

      organizationalLevel: "Enterprise",

      strategicObjective: "SO-002",

      resultsFrameworkReference: "SR-002",

      logicalFrameworkReference: "Outcome",

      unitOfMeasure: "Researchers",

      calculationMethod:
        "Total participants completing approved training.",

      baseline: 0,

      target: 0,

      currentValue: 0,

      reportingFrequency: "Quarterly",

      dataSource:
        "Capacity Development System",

      collectionMethod: "Hybrid",

      responsibleOffice:
        "Capacity Development Office",

      dashboardVisible: true,

      qualityAssuranceRequired: true,

      sdgs: [

        "SDG 4",

        "SDG 8",

      ],

    },

    {

      id: "PI-003",

      code: "POL-001",

      title: "Policies Influenced",

      description:
        "Number of policies informed or influenced by institutional research.",

      category: "Impact",

      organizationalLevel: "Enterprise",

      strategicObjective: "SO-003",

      resultsFrameworkReference: "SR-003",

      logicalFrameworkReference: "Impact",

      unitOfMeasure: "Policies",

      calculationMethod:
        "Verified policy documents citing or adopting institutional evidence.",

      baseline: 0,

      target: 0,

      currentValue: 0,

      reportingFrequency: "Annual",

      dataSource:
        "Policy Engagement Database",

      collectionMethod: "Manual Verification",

      responsibleOffice:
        "Policy & Partnerships Office",

      dashboardVisible: true,

      qualityAssuranceRequired: true,

      sdgs: [

        "SDG 16",

        "SDG 17",

      ],

    },

  ],

  /* -----------------------------------------------------------------
     Supported Units
  ----------------------------------------------------------------- */

  supportedUnits: [

    "People",

    "Projects",

    "Programmes",

    "Publications",

    "Policies",

    "Institutions",

    "Communities",

    "Events",

    "Partnerships",

    "Percent",

    "Score",

    "Currency",

    "Hours",

    "Days",

    "Documents",

  ],

  /* -----------------------------------------------------------------
     Data Quality
  ----------------------------------------------------------------- */

  dataQuality: {

    validationRequired: true,

    duplicateDetection: true,

    automatedVerification: true,

    auditTrail: true,

    evidenceRequired: true,

    versionControl: true,

  },

  /* -----------------------------------------------------------------
     Dashboard Integration
  ----------------------------------------------------------------- */

  dashboardIntegration: {

    executiveDashboard: true,

    analyticsDashboard: true,

    clusterDashboards: true,

    grantReporting: true,

    annualReports: true,

    accreditationReporting: true,

    donorReporting: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    centralizedRegistry: true,

    indicatorReuseRequired: true,

    crossClusterReporting: true,

    annualReview: true,

    executiveApproval: true,

  },

};