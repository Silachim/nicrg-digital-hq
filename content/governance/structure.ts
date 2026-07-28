import type { GovernanceStructureProps } from "@/components/governance/types";

export const structure: GovernanceStructureProps = {
  badge: "Governance Structure",

  title: "Institutional Governance Architecture",

  description:
    "NICRG operates through an integrated governance structure that defines leadership responsibilities, institutional accountability, strategic oversight, and operational coordination.",

  structures: [
    {
      title: "General Assembly",

      description:
        "The supreme governing body responsible for major constitutional decisions and election of institutional leadership.",

      reportsTo: "Institutional Members",

      members: 250,
    },

    {
      title: "Board of Trustees",

      description:
        "Provides long-term institutional stewardship, governance oversight, policy direction, and fiduciary accountability.",

      reportsTo: "General Assembly",

      members: 9,
    },

    {
      title: "Executive Council",

      description:
        "Responsible for implementing institutional strategy and overseeing day-to-day administration of NICRG.",

      reportsTo: "Board of Trustees",

      members: 12,
    },

    {
      title: "Standing Committees",

      description:
        "Support governance through specialized oversight in research, ethics, finance, membership, publications, and partnerships.",

      reportsTo: "Executive Council",

      members: 30,
    },

    {
      title: "Research Advisory Council",

      description:
        "Provides scientific guidance on research quality, innovation, ethics, and national research priorities.",

      reportsTo: "Executive Council",

      members: 15,
    },

    {
      title: "National Secretariat",

      description:
        "Coordinates administration, communications, programmes, member services, finance, and institutional operations.",

      reportsTo: "Executive Council",

      members: 8,
    },
  ],
};