/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: clusterD.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Content for Strategic Research Cluster D.
 * --------------------------------------------------------
 */

import { researchAreas } from "./researchAreas";

export const clusterD = {
  id: "cluster-d",

  short: "Cluster D",

  title: "Economy, Enterprise & Governance",

  director: "Vacant",

  description:
    "Cluster D promotes interdisciplinary research that strengthens economic development, entrepreneurship, governance, public policy, agriculture, and institutional transformation.",

  mission:
    "Generate evidence that supports inclusive economic growth, good governance, enterprise development, and resilient public institutions.",

  researchAreas: researchAreas.clusterD,

  objectives: [
    "Support entrepreneurship development",

    "Strengthen governance systems",

    "Improve public administration",

    "Promote financial inclusion",

    "Advance agricultural development",

    "Stimulate sustainable economic growth",
  ],

  priorityThemes: [
    "Entrepreneurship",

    "Governance",

    "Public Policy",

    "Agriculture",

    "Financial Inclusion",

    "Economic Development",
  ],
} as const;