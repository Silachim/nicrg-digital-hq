/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: clusterE.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Content for Strategic Research Cluster E.
 * --------------------------------------------------------
 */

import { researchAreas } from "./researchAreas";

export const clusterE = {
  id: "cluster-e",

  short: "Cluster E",

  title: "Community Development",

  director: "Vacant",

  description:
    "Cluster E promotes participatory, community-driven research that empowers local communities, strengthens civil society, builds institutional capacity, and advances sustainable livelihoods.",

  mission:
    "Produce impactful research that improves community wellbeing through inclusive development, civic participation, and locally driven innovation.",

  researchAreas: researchAreas.clusterE,

  objectives: [
    "Promote community empowerment",

    "Strengthen civic engagement",

    "Support local innovation",

    "Build institutional capacity",

    "Advance social inclusion",

    "Improve sustainable livelihoods",
  ],

  priorityThemes: [
    "Community Development",

    "Civic Engagement",

    "Social Innovation",

    "Capacity Building",

    "Volunteerism",

    "Sustainable Livelihoods",
  ],
} as const;