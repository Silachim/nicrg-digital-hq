import type { GovernanceCouncilProps } from "@/components/governance/types";

export const council: GovernanceCouncilProps = {
  badge: "Governing Council",

  title: "Strategic Oversight and Institutional Stewardship",

  description:
    "The Governing Council provides independent oversight, strategic guidance, and institutional accountability to ensure NICRG fulfills its mission responsibly and sustainably.",

  members: [
    {
      name: "Council Chair",

      position: "Chairperson",

      biography:
        "Provides strategic oversight and chairs meetings of the Governing Council.",

      status: "Chair",
    },

    {
      name: "Vice Chair",

      position: "Deputy Chairperson",

      biography:
        "Supports governance oversight and institutional planning.",

      status: "Vice Chair",
    },

    {
      name: "Secretary",

      position: "Council Secretary",

      biography:
        "Coordinates governance documentation, policy records, and institutional compliance.",

      status: "Executive",
    },

    {
      name: "Member",

      position: "Research Representative",

      biography:
        "Represents the interests of researchers and promotes research excellence.",

      status: "Member",
    },

    {
      name: "Member",

      position: "Industry Representative",

      biography:
        "Provides industry perspectives that strengthen innovation and knowledge translation.",

      status: "Member",
    },

    {
      name: "Member",

      position: "Academic Representative",

      biography:
        "Strengthens collaboration with universities and higher education institutions.",

      status: "Member",
    },
  ],
};