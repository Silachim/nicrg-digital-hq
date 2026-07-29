/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: researchFunding.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Defines NICRG's research funding strategy.
 * --------------------------------------------------------
 */

export const researchFunding = {
  badge: "Research Funding",

  title: "Supporting Research Through Strategic Investment",

  description:
    "NICRG actively pursues diverse funding opportunities that sustain high-quality interdisciplinary research, strengthen institutional capacity, and maximize societal impact.",

  fundingSources: [
    {
      title: "Competitive Research Grants",

      description:
        "National and international research funding agencies supporting interdisciplinary scholarship.",
    },

    {
      title: "Government Research Funds",

      description:
        "Research contracts and policy studies commissioned by government institutions.",
    },

    {
      title: "Development Partners",

      description:
        "Funding from multilateral agencies, international organizations, and foundations.",
    },

    {
      title: "Industry Collaboration",

      description:
        "Research partnerships with private-sector organizations addressing innovation and workforce needs.",
    },

    {
      title: "Philanthropic Foundations",

      description:
        "Support for research, capacity building, scholarships, and community engagement.",
    },

    {
      title: "Institutional Contributions",

      description:
        "Membership fees, donations, endowments, and internally generated research support.",
    },
  ],

  priorities: [
    "Interdisciplinary Research",

    "Research Capacity Building",

    "Graduate Research",

    "Policy Innovation",

    "Knowledge Translation",

    "Community-Based Research",
  ],

  opportunities: [],
} as const;