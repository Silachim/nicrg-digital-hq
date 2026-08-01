/* =====================================================================
   Enterprise Logical Framework
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Logical Framework
===================================================================== */

export const logicalFramework: T.LogicalFramework = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-logframe",

  code: "NICRG-MEAL-LF-001",

  version: "1.0.0",

  badge: "Logical Framework",

  title: "NICRG Enterprise Logical Framework",

  description:
    "The Enterprise Logical Framework translates the institutional Theory of Change into measurable objectives, outcomes, outputs, indicators, assumptions, risks, and verification mechanisms across all organizational levels.",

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
     Goal
  ----------------------------------------------------------------- */

  goal: {

    statement:
      "Improve education, research, innovation, institutional effectiveness, and societal development through evidence-based programmes and strategic partnerships.",

    indicators: [

      "National and international research impact",

      "Educational improvement",

      "Policy influence",

      "Institutional sustainability",

    ],

  },

  /* -----------------------------------------------------------------
     Purpose / Outcome
  ----------------------------------------------------------------- */

  purpose: {

    statement:
      "Strengthen NICRG's capacity to generate evidence, develop people, influence policy, foster innovation, and improve community outcomes.",

    indicators: [

      "Programme effectiveness",

      "Research utilization",

      "Stakeholder satisfaction",

      "Institutional performance",

    ],

  },

  /* -----------------------------------------------------------------
     Results Chain
  ----------------------------------------------------------------- */

  resultsChain: {

    inputs: [

      "Funding",

      "Researchers",

      "Infrastructure",

      "Technology",

      "Partnerships",

      "Policies",

    ],

    activities: [

      "Conduct research",

      "Implement programmes",

      "Deliver training",

      "Develop innovations",

      "Engage communities",

      "Disseminate findings",

    ],

    outputs: [

      "Publications",

      "Research projects",

      "Training programmes",

      "Datasets",

      "Policy briefs",

      "Knowledge products",

    ],

    outcomes: [

      "Improved institutional performance",

      "Evidence-informed decision making",

      "Greater collaboration",

      "Increased research utilization",

    ],

    impact: [

      "Improved societal well-being",

      "Sustainable educational systems",

      "Global research leadership",

    ],

  },

  /* -----------------------------------------------------------------
     Indicator Matrix
  ----------------------------------------------------------------- */

  indicatorLevels: [

    "Goal",

    "Outcome",

    "Output",

    "Activity",

    "Input",

  ],

  /* -----------------------------------------------------------------
     Means of Verification
  ----------------------------------------------------------------- */

  meansOfVerification: [

    "Research publications",

    "Monitoring reports",

    "Evaluation reports",

    "Administrative records",

    "Financial reports",

    "Surveys",

    "Institutional dashboards",

    "Government reports",

    "Partner reports",

  ],

  /* -----------------------------------------------------------------
     Assumptions
  ----------------------------------------------------------------- */

  assumptions: [

    "Stable institutional governance",

    "Sustained funding",

    "Stakeholder commitment",

    "Reliable data collection",

    "Supportive policy environment",

  ],

  /* -----------------------------------------------------------------
     Risks
  ----------------------------------------------------------------- */

  risks: [

    "Funding constraints",

    "Policy uncertainty",

    "Operational disruptions",

    "Technology failures",

    "Human resource turnover",

    "Economic instability",

  ],

  /* -----------------------------------------------------------------
     Reporting
  ----------------------------------------------------------------- */

  reporting: {

    frequency: "Quarterly",

    annualReview: true,

    externalEvaluation: true,

    executiveDashboard: true,

    automatedReporting: true,

  },

  /* -----------------------------------------------------------------
     Organizational Levels
  ----------------------------------------------------------------- */

  organizationalLevels: [

    {

      id: "enterprise",

      title: "Enterprise",

      description:
        "Institution-wide logical framework.",

    },

    {

      id: "cluster",

      title: "Cluster",

      description:
        "Cluster-specific logical frameworks aligned with enterprise priorities.",

    },

    {

      id: "department",

      title: "Department",

      description:
        "Departmental implementation framework.",

    },

    {

      id: "programme",

      title: "Programme",

      description:
        "Programme-level results framework.",

    },

    {

      id: "project",

      title: "Project",

      description:
        "Project implementation framework.",

    },

    {

      id: "grant",

      title: "Grant",

      description:
        "Grant-specific logical framework satisfying donor requirements.",

    },

  ],

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    versionControl: true,

    approvalWorkflow: true,

    auditTrail: true,

    evidenceLinked: true,

    indicatorRegistryLinked: true,

    riskRegisterLinked: true,

    dashboardIntegrated: true,

  },

};