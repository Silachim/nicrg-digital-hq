/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: clusterC.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Content for Strategic Research Cluster C.
 * --------------------------------------------------------
 */

import { researchAreas } from "./researchAreas";

export const clusterC = {
  id: "cluster-c",

  short: "Cluster C",

  title: "Innovation, Technology & Environment",

  director: "Vacant",

  description:
    "Cluster C advances interdisciplinary research that leverages innovation, emerging technologies, artificial intelligence, and environmental sustainability to address contemporary societal challenges.",

  mission:
    "Generate innovative solutions that accelerate digital transformation, technological advancement, environmental stewardship, and sustainable development.",

  researchAreas: researchAreas.clusterC,

  objectives: [
    "Advance artificial intelligence research",

    "Promote digital transformation",

    "Support climate resilience",

    "Strengthen environmental sustainability",

    "Encourage STEM innovation",

    "Develop emerging technologies",
  ],

  priorityThemes: [
    "Artificial Intelligence",

    "Digital Transformation",

    "Climate Change",

    "Environmental Sustainability",

    "Renewable Energy",

    "STEM Innovation",
  ],
} as const;