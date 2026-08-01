/* =====================================================================
   Enterprise Results Framework
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Results Framework
===================================================================== */

export const resultsFramework: T.ResultsFramework = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-results-framework",

  code: "NICRG-MEAL-RF-001",

  version: "1.0.0",

  badge: "Results Framework",

  title: "NICRG Enterprise Results Framework",

  description:
    "The Enterprise Results Framework defines the institutional hierarchy of expected results, aligns strategic objectives with measurable outcomes, and establishes a standardized structure for monitoring organizational performance across all levels.",

  status: "Active",

  enterpriseId: "NICRG",

  clusterId: "",

  departmentId: "",

  programmeId: "",

  projectId: "",

  initiativeId: "",

  ownerId: "",

  reportingPeriod: "2027",

  financialYear: "2027",

  owner: "Enterprise MEAL Office",

  reviewFrequency: "Annual",

  /* -----------------------------------------------------------------
     Strategic Results
  ----------------------------------------------------------------- */

  strategicResults: [

    {

      id: "SR-001",

      title: "Research Excellence",

      description:
        "Strengthen research quality, productivity, integrity, and global visibility.",

      expectedOutcomes: [

        "Higher quality publications",

        "Increased research funding",

        "Greater international collaboration",

      ],

      relatedSdgs: [

        "SDG 4",

        "SDG 9",

        "SDG 17",

      ],

    },

    {

      id: "SR-002",

      title: "Education & Capacity Development",

      description:
        "Improve educational quality through research-informed practice and professional learning.",

      expectedOutcomes: [

        "Improved teaching quality",

        "Enhanced learner achievement",

        "Strengthened institutional capacity",

      ],

      relatedSdgs: [

        "SDG 4",

        "SDG 8",

      ],

    },

    {

      id: "SR-003",

      title: "Policy & Societal Impact",

      description:
        "Increase the use of research evidence in policy, practice, and community development.",

      expectedOutcomes: [

        "Evidence-informed policymaking",

        "Community transformation",

        "Institutional influence",

      ],

      relatedSdgs: [

        "SDG 16",

        "SDG 17",

      ],

    },

  ],

  /* -----------------------------------------------------------------
     Results Hierarchy
  ----------------------------------------------------------------- */

  hierarchy: {

    impact: {

      title: "Institutional Impact",

      description:
        "Long-term transformational change attributable to NICRG's mission.",

    },

    outcomes: {

      title: "Strategic Outcomes",

      description:
        "Medium- and long-term organizational results achieved through coordinated implementation.",

    },

    outputs: {

      title: "Outputs",

      description:
        "Direct products and services delivered through institutional activities.",

    },

    activities: {

      title: "Activities",

      description:
        "Operational actions undertaken to produce outputs.",

    },

    inputs: {

      title: "Inputs",

      description:
        "Resources invested to implement programmes and projects.",

    },

  },

  /* -----------------------------------------------------------------
     Performance Dimensions
  ----------------------------------------------------------------- */

  performanceDimensions: [

    "Effectiveness",

    "Efficiency",

    "Relevance",

    "Sustainability",

    "Impact",

    "Equity",

    "Innovation",

    "Institutional Capacity",

  ],

  /* -----------------------------------------------------------------
     Alignment
  ----------------------------------------------------------------- */

  alignment: {

    theoryOfChange: true,

    logicalFramework: true,

    strategicObjectives: true,

    enterpriseIndicators: true,

    monitoringFramework: true,

    evaluationFramework: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Reporting Levels
  ----------------------------------------------------------------- */

  reportingLevels: [

    "Enterprise",

    "Cluster",

    "Department",

    "Programme",

    "Project",

    "Grant",

  ],

  /* -----------------------------------------------------------------
     Data Sources
  ----------------------------------------------------------------- */

  dataSources: [

    "Indicator Registry",

    "Project Reports",

    "Monitoring Reports",

    "Evaluation Reports",

    "Administrative Records",

    "Financial Systems",

    "Research Management System",

    "Executive Dashboard",

  ],

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    automatedAggregation: true,

    enterpriseReporting: true,

    auditTrail: true,

    indicatorSynchronization: true,

    crossClusterReporting: true,

    annualValidation: true,

    executiveApproval: true,

  },

};