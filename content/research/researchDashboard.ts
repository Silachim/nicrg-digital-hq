/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: researchDashboard.ts
 * Version: 2.0.0
 *
 * Purpose:
 * Executive dashboard for monitoring NICRG's
 * research ecosystem, institutional growth,
 * and strategic performance.
 * --------------------------------------------------------
 */

export const researchDashboard = {
  badge: "Executive Dashboard",

  title: "Research Performance Dashboard",

  description:
    "An executive overview of NICRG's research ecosystem, institutional capacity, strategic partnerships, knowledge production, and national development contributions.",

  summary: {
    currentPhase: "Foundation",

    reportingCycle: "Quarterly",

    framework: "Monitoring, Evaluation & Learning (MEL)",

    lastUpdated: "July 2026",
  },

  keyMetrics: [
    {
      title: "Strategic Research Clusters",

      value: 5,

      suffix: "",

      status: "Operational",

      color: "emerald",
    },

    {
      title: "Research Areas",

      value: 96,

      suffix: "",

      status: "Active",

      color: "blue",
    },

    {
      title: "Research Projects",

      value: 0,

      suffix: "+",

      status: "Pipeline",

      color: "amber",
    },

    {
      title: "Strategic Partnerships",

      value: 0,

      suffix: "+",

      status: "Growing",

      color: "purple",
    },

    {
      title: "Knowledge Products",

      value: 0,

      suffix: "+",

      status: "Launching",

      color: "rose",
    },

    {
      title: "Researchers",

      value: 0,

      suffix: "+",

      status: "Recruiting",

      color: "emerald",
    },
  ],

  performanceIndicators: [
    {
      title: "Research Capacity",

      progress: 82,

      status: "Emerging",

      description:
        "Building institutional research infrastructure and interdisciplinary capacity.",
    },

    {
      title: "Knowledge Translation",

      progress: 40,

      status: "Developing",

      description:
        "Transforming research evidence into policy, practice, and innovation.",
    },

    {
      title: "Strategic Partnerships",

      progress: 35,

      status: "Growing",

      description:
        "Expanding collaboration with universities, governments, NGOs, and industry.",
    },

    {
      title: "Institutional Visibility",

      progress: 45,

      status: "Expanding",

      description:
        "Increasing national and international recognition of NICRG.",
    },

    {
      title: "Community Impact",

      progress: 30,

      status: "Building",

      description:
        "Strengthening research engagement with communities and policymakers.",
    },
  ],

  priorities: [
    "Launch flagship interdisciplinary research projects.",

    "Strengthen institutional governance.",

    "Expand national and international partnerships.",

    "Increase research funding opportunities.",

    "Develop policy engagement mechanisms.",

    "Build researcher capacity and mentorship programmes.",
  ],

  outlook: {
    vision:
      "Transition from NICRG to the Nigerian Institute for Interdisciplinary Research and Policy (NIIRP).",

    nextMilestone:
      "Launch the first institutional research portfolio and policy brief series.",

    strategicGoal:
      "Become Nigeria's leading interdisciplinary research and policy institute.",
  },
} as const;