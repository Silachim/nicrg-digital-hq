/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: clusterB.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Content for Strategic Research Cluster B.
 * --------------------------------------------------------
 */

import { researchAreas } from "./researchAreas";

export const clusterB = {
  id: "cluster-b",

  short: "Cluster B",

  title: "Health, Security & Social Development",

  director: "Vacant",

  description:
    "Cluster B promotes interdisciplinary research that improves public health, strengthens security systems, advances social inclusion, and builds resilient communities.",

  mission:
    "Produce research that improves wellbeing, strengthens institutions, and enhances human security.",

  researchAreas: researchAreas.clusterB,

  objectives: [
    "Strengthen healthcare systems",

    "Improve public health",

    "Support national security",

    "Promote gender equality",

    "Advance child protection",

    "Build resilient communities",
  ],

  priorityThemes: [
    "Public Health",

    "Mental Health",

    "Security Studies",

    "Peacebuilding",

    "Gender Studies",

    "Social Protection",
  ],
} as const;