/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: impactMetrics.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Institutional research performance indicators.
 * --------------------------------------------------------
 */

export const impactMetrics = {
  badge: "Institutional Performance",

  title: "Tracking Research Excellence and National Contribution",

  description:
    "NICRG continuously monitors institutional growth through measurable indicators that reflect research productivity, partnerships, policy engagement, and societal impact.",

  metrics: [
    {
      label: "Strategic Research Clusters",
      value: 5,
      suffix: "",
      description:
        "Interdisciplinary research ecosystems supporting national priorities.",
    },

    {
      label: "Research Projects",
      value: 0,
      suffix: "+",
      description:
        "Collaborative interdisciplinary research initiatives.",
    },

    {
      label: "Policy Briefs",
      value: 0,
      suffix: "+",
      description:
        "Evidence translated for decision-makers.",
    },

    {
      label: "Strategic Partnerships",
      value: 0,
      suffix: "+",
      description:
        "Collaborations with academia, government, industry, and development organizations.",
    },

    {
      label: "Scholarly Publications",
      value: 0,
      suffix: "+",
      description:
        "Peer-reviewed articles, books, reports, and knowledge products.",
    },

    {
      label: "Communities Reached",
      value: 0,
      suffix: "+",
      description:
        "Communities benefiting from NICRG research and outreach.",
    },
  ],
} as const;