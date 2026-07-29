/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: researchPartners.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Strategic partnership framework for NICRG.
 * --------------------------------------------------------
 */

export const researchPartners = {
  badge: "Strategic Partnerships",

  title: "Building Partnerships for Greater Impact",

  description:
    "NICRG collaborates with institutions whose expertise, resources, and shared commitment strengthen interdisciplinary research, innovation, evidence-informed policy, and sustainable national development.",

  partnershipCategories: [
    {
      title: "Universities",

      description:
        "Collaborative research, faculty exchange, student development, and joint publications.",
    },

    {
      title: "Government",

      description:
        "Policy research, institutional strengthening, programme evaluation, and evidence-informed decision making.",
    },

    {
      title: "Development Partners",

      description:
        "Collaborative initiatives addressing national and regional development priorities.",
    },

    {
      title: "Industry",

      description:
        "Innovation, technology transfer, entrepreneurship, and workforce development.",
    },

    {
      title: "Civil Society",

      description:
        "Community engagement, advocacy, implementation research, and social innovation.",
    },

    {
      title: "International Organizations",

      description:
        "Global research collaboration, technical assistance, funding, and capacity building.",
    },
  ],

  currentPartners: [],

  upcomingPartners: [],
} as const;