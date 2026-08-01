/* =====================================================================
   Enterprise Strategic Objectives
   Enterprise MEAL System
===================================================================== */

import * as T from "../../../types";

/* =====================================================================
   Enterprise Strategic Objectives
===================================================================== */

export const strategicObjectives: T.StrategicObjectives = {

  /* -----------------------------------------------------------------
     Identity
  ----------------------------------------------------------------- */

  id: "enterprise-strategic-objectives",

  code: "NICRG-MEAL-SO-001",

  version: "1.0.0",

  badge: "Strategic Objectives",

  title: "NICRG Enterprise Strategic Objectives",

  description:
    "The Enterprise Strategic Objectives translate the institutional mission, Theory of Change, and Results Framework into measurable strategic priorities that guide programmes, projects, and institutional decision-making.",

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

  owner: "Enterprise Strategy & MEAL Office",

  reviewFrequency: "Annual",

  /* -----------------------------------------------------------------
     Objectives
  ----------------------------------------------------------------- */

  objectives: [

    {

      id: "SO-001",

      code: "RESEARCH-01",

      title: "Advance Research Excellence",

      description:
        "Strengthen the quality, productivity, visibility, integrity, and impact of research across the institution.",

      strategicPillar: "Research Excellence",

      executivePriority: "Critical",

      theoryOfChangeReference: "Research Excellence",

      logicalFrameworkReference: "Goal",

      resultsFrameworkReference: "SR-001",

      ownerOffice: "Office of Research & Innovation",

      supportingClusters: [

        "Cluster A",

      ],

      supportingProgrammes: [],

      supportingProjects: [],

      relatedIndicators: [],

      baseline: "",

      target: "",

      currentProgress: 0,

      reportingFrequency: "Quarterly",

      budgetLinked: true,

      dependencies: [],

      risks: [],

      sdgs: [

        "SDG 4",

        "SDG 9",

        "SDG 17",

      ],

    },

    {

      id: "SO-002",

      code: "CAPACITY-01",

      title: "Strengthen Human Capacity",

      description:
        "Develop researchers, educators, students, professionals, and institutional leaders through evidence-informed capacity development.",

      strategicPillar: "Capacity Development",

      executivePriority: "High",

      theoryOfChangeReference: "Capacity Development",

      logicalFrameworkReference: "Outcome",

      resultsFrameworkReference: "SR-002",

      ownerOffice: "Capacity Development Office",

      supportingClusters: [],

      supportingProgrammes: [],

      supportingProjects: [],

      relatedIndicators: [],

      baseline: "",

      target: "",

      currentProgress: 0,

      reportingFrequency: "Quarterly",

      budgetLinked: true,

      dependencies: [],

      risks: [],

      sdgs: [

        "SDG 4",

        "SDG 8",

      ],

    },

    {

      id: "SO-003",

      code: "POLICY-01",

      title: "Increase Policy & Societal Impact",

      description:
        "Promote evidence-informed policy, community engagement, innovation, and sustainable societal development.",

      strategicPillar: "Policy Influence",

      executivePriority: "High",

      theoryOfChangeReference: "Policy Influence",

      logicalFrameworkReference: "Impact",

      resultsFrameworkReference: "SR-003",

      ownerOffice: "Policy & Partnerships Office",

      supportingClusters: [],

      supportingProgrammes: [],

      supportingProjects: [],

      relatedIndicators: [],

      baseline: "",

      target: "",

      currentProgress: 0,

      reportingFrequency: "Quarterly",

      budgetLinked: true,

      dependencies: [],

      risks: [],

      sdgs: [

        "SDG 16",

        "SDG 17",

      ],

    },

  ],

  /* -----------------------------------------------------------------
     Alignment
  ----------------------------------------------------------------- */

  alignment: {

    mission: true,

    vision: true,

    theoryOfChange: true,

    logicalFramework: true,

    resultsFramework: true,

    enterpriseIndicators: true,

    monitoringFramework: true,

    evaluationFramework: true,

    executiveDashboard: true,

  },

  /* -----------------------------------------------------------------
     Governance
  ----------------------------------------------------------------- */

  governance: {

    executiveApprovalRequired: true,

    annualReviewRequired: true,

    budgetAlignmentRequired: true,

    indicatorAlignmentRequired: true,

    crossClusterAlignment: true,

    auditTrailEnabled: true,

    versionControlEnabled: true,

  },

};