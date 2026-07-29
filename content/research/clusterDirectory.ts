/**
 * --------------------------------------------------------
 * NICRG Research Content
 * File: clusterDirectory.ts
 * Version: 1.0.0
 *
 * Purpose:
 * Master directory for NICRG Strategic
 * Research Clusters.
 *
 * Every component, page, project,
 * publication, researcher profile,
 * dashboard, and policy brief should
 * reference this file rather than
 * hardcoding cluster information.
 * --------------------------------------------------------
 */

export const clusterDirectory = {
  clusterA: {
    id: "cluster-a",

    short: "Cluster A",

    title: "Human Capital & Education",

    slug: "/research/clusters/cluster-a",

    color: "emerald",

    icon: "graduation",
  },

  clusterB: {
    id: "cluster-b",

    short: "Cluster B",

    title: "Health, Security & Social Development",

    slug: "/research/clusters/cluster-b",

    color: "blue",

    icon: "shield",
  },

  clusterC: {
    id: "cluster-c",

    short: "Cluster C",

    title: "Innovation, Technology & Environment",

    slug: "/research/clusters/cluster-c",

    color: "purple",

    icon: "cpu",
  },

  clusterD: {
    id: "cluster-d",

    short: "Cluster D",

    title: "Economy, Enterprise & Governance",

    slug: "/research/clusters/cluster-d",

    color: "amber",

    icon: "briefcase",
  },

  clusterE: {
    id: "cluster-e",

    short: "Cluster E",

    title: "Community Development",

    slug: "/research/clusters/cluster-e",

    color: "rose",

    icon: "users",
  },
} as const;