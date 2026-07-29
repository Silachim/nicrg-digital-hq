/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: dashboard.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Executive Research Dashboard data.
 * --------------------------------------------------------
 */

export const dashboard = {
  badge: "Institutional Impact",

  title: "Measuring Progress. Strengthening Institutions.",

  description:
    "An executive overview of NICRG's research ecosystem, institutional capacity, strategic partnerships, and national development priorities.",

  metrics: [
    {
      value: 5,
      title: "Research Clusters",
      category: "Research Infrastructure",
      status: "Active",
    },

    {
      value: 0,
      title: "Policy Briefs",
      category: "Knowledge Translation",
      status: "Building",
    },

    {
      value: 0,
      title: "Research Projects",
      category: "Research Portfolio",
      status: "Launching",
    },

    {
      value: 0,
      title: "Strategic Partners",
      category: "Collaboration",
      status: "Growing",
    },
  ],

  indicators: [
    {
      title: "Research Capacity",
      value: 80,
      status: "Emerging",
      color: "emerald",

      description:
        "Building interdisciplinary research infrastructure and institutional capability.",
    },

    {
      title: "Knowledge Translation",
      value: 35,
      status: "Building",
      color: "purple",

      description:
        "Converting evidence into practical policy recommendations.",
    },

    {
      title: "Strategic Partnerships",
      value: 45,
      status: "Growing",
      color: "blue",

      description:
        "Expanding collaborations with universities, government, industry, and development partners.",
    },

    {
      title: "National Reach",
      value: 30,
      status: "Expanding",
      color: "amber",

      description:
        "Increasing institutional visibility and nationwide engagement.",
    },
  ],

  outlook: {
    phase: "FOUNDATION",

    priority:
      "Strengthening governance, research excellence, interdisciplinary collaboration, and institutional credibility.",

    milestone:
      "Launch the first collaborative interdisciplinary research projects.",

    vision:
      "Transition into the Nigerian Institute for Interdisciplinary Research and Policy (NIIRP).",
  },

  footer: {
    lastUpdated: "July 2026",

    reportingCycle: "Quarterly",

    framework:
      "Monitoring, Evaluation & Learning (MEL)",

    version: "Version 1.0",
  },
} as const;