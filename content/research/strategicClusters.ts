/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: strategicClusters.ts
 * Version: 2.0.0
 *
 * Purpose:
 * Defines NICRG's five Strategic Research
 * Clusters and links each cluster to its
 * corresponding research areas.
 * --------------------------------------------------------
 */

import { researchAreas } from "./researchAreas";

export const strategicClusters = {
  badge: "Strategic Research Clusters",

  title: "Five Strategic Research Clusters",

  description:
    "NICRG's research ecosystem is organized into five Strategic Research Clusters that foster interdisciplinary collaboration while addressing Nigeria's most pressing development priorities. Each cluster integrates diverse disciplines, supports evidence-informed policy, and promotes sustainable national development.",

  items: [
    {
      id: "cluster-a",

      short: "Cluster A",

      title: "Human Capital & Education",

      icon: "graduation",

      color: "emerald",

      director: "Vacant",

      description:
        "Advancing research that strengthens education, learning, workforce development, and human capital for sustainable national transformation.",

      researchAreas: researchAreas.clusterA,

      href: "/research/clusters/cluster-a",
    },

    {
      id: "cluster-b",

      short: "Cluster B",

      title: "Health, Security & Social Development",

      icon: "shield",

      color: "blue",

      director: "Vacant",

      description:
        "Promoting interdisciplinary research that improves public health, strengthens security, advances social inclusion, and enhances community resilience.",

      researchAreas: researchAreas.clusterB,

      href: "/research/clusters/cluster-b",
    },

    {
      id: "cluster-c",

      short: "Cluster C",

      title: "Innovation, Technology & Environment",

      icon: "cpu",

      color: "purple",

      director: "Vacant",

      description:
        "Driving innovation through artificial intelligence, digital transformation, environmental sustainability, and emerging technologies.",

      researchAreas: researchAreas.clusterC,

      href: "/research/clusters/cluster-c",
    },

    {
      id: "cluster-d",

      short: "Cluster D",

      title: "Economy, Enterprise & Governance",

      icon: "briefcase",

      color: "amber",

      director: "Vacant",

      description:
        "Generating evidence that supports entrepreneurship, governance, economic transformation, financial inclusion, agriculture, and sustainable enterprise development.",

      researchAreas: researchAreas.clusterD,

      href: "/research/clusters/cluster-d",
    },

    {
      id: "cluster-e",

      short: "Cluster E",

      title: "Community Development",

      icon: "users",

      color: "rose",

      director: "Vacant",

      description:
        "Empowering communities through participatory research, social innovation, civic engagement, capacity building, and sustainable local development.",

      researchAreas: researchAreas.clusterE,

      href: "/research/clusters/cluster-e",
    },
  ],
} as const;