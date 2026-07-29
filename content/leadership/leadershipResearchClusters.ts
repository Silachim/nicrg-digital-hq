/**
 * --------------------------------------------------------
 * NICRG Leadership Content
 * File: leadershipResearchClusters.ts
 * Version: 3.0.0
 *
 * Purpose:
 * Defines NICRG's Strategic Research Clusters
 * and links each cluster to its respective
 * Research Director.
 * --------------------------------------------------------
 */

import type { LeadershipClusterProps } from "@/components/leadership/types";

import { leadershipMembers } from "./leadershipMembers";

export const leadershipResearchClusters: LeadershipClusterProps = {
  badge: "Strategic Research Leadership",

  title: "Leadership of the Strategic Research Clusters",

  description:
    "NICRG's interdisciplinary research ecosystem is organized into five Strategic Research Clusters. Each cluster is led by a dedicated Research Director responsible for fostering collaboration, strengthening research quality, encouraging innovation, and translating research into measurable societal impact.",

  clusters: [
    {
      id: "cluster-a",

      name: "Cluster A – Human Capital & Education",

      description:
        "Promotes research in education, curriculum innovation, teacher development, lifelong learning, workforce development, youth empowerment, and human capital advancement.",

      director: leadershipMembers.find(
        (member) => member.id === "cluster-a"
      )!,
    },

    {
      id: "cluster-b",

      name: "Cluster B – Health, Security & Social Development",

      description:
        "Coordinates interdisciplinary research addressing healthcare, public health, security, peacebuilding, social protection, gender inclusion, and community wellbeing.",

      director: leadershipMembers.find(
        (member) => member.id === "cluster-b"
      )!,
    },

    {
      id: "cluster-c",

      name: "Cluster C – Innovation, Technology & Environment",

      description:
        "Leads research in artificial intelligence, digital transformation, climate resilience, renewable energy, environmental sustainability, scientific innovation, and emerging technologies.",

      director: leadershipMembers.find(
        (member) => member.id === "cluster-c"
      )!,
    },

    {
      id: "cluster-d",

      name: "Cluster D – Economy, Enterprise & Governance",

      description:
        "Supports research on entrepreneurship, MSME development, governance, public administration, economic policy, financial inclusion, agriculture, and institutional reform.",

      director: leadershipMembers.find(
        (member) => member.id === "cluster-d"
      )!,
    },

    {
      id: "cluster-e",

      name: "Cluster E – Community Development",

      description:
        "Promotes participatory research that strengthens communities through local innovation, civic engagement, capacity building, volunteerism, social inclusion, and sustainable development initiatives.",

      director: leadershipMembers.find(
        (member) => member.id === "cluster-e"
      )!,
    },
  ],
};