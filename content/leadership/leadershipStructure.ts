/**
 * --------------------------------------------------------
 * NICRG Leadership Content
 * File: leadershipStructure.ts
 * --------------------------------------------------------
 */

import type { LeadershipStructureProps } from "@/components/leadership/types";

export const leadershipStructure: LeadershipStructureProps = {
  badge: "Institutional Structure",

  title: "A Leadership Structure Designed for Excellence",

  description:
    "NICRG operates through a layered governance and leadership framework that promotes accountability, strategic oversight, interdisciplinary collaboration, and effective institutional management.",

  levels: [
    {
      title: "Governance",

      description:
        "Provides constitutional oversight, long-term strategy, and institutional accountability.",

      offices: [
        "General Assembly",
        "Board of Trustees",
      ],
    },

    {
      title: "Executive Leadership",

      description:
        "Coordinates day-to-day management, policy implementation, and institutional operations.",

      offices: [
        "Executive Committee",
        "President / Coordinator",
        "Vice Coordinator",
        "Secretary",
      ],
    },

    {
      title: "Research Leadership",

      description:
        "Leads NICRG's interdisciplinary research ecosystem across five strategic research clusters.",

      offices: [
        "Cluster A Director",
        "Cluster B Director",
        "Cluster C Director",
        "Cluster D Director",
        "Cluster E Director",
      ],
    },

    {
      title: "Institutional Support",

      description:
        "Provides operational, financial, publication, communications, conference, and community leadership.",

      offices: [
        "Finance Director",
        "Communications Officer",
        "Conference Chair",
        "Publications Editor",
        "Community Development Officer",
      ],
    },

    {
      title: "Strategic Advisory",

      description:
        "Offers independent scientific, professional, and policy guidance to strengthen NICRG's institutional impact.",

      offices: [
        "Research Advisory Council",
      ],
    },
  ],
};