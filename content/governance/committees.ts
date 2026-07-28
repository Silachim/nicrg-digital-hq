import type {
  GovernanceCommitteeProps,
} from "@/components/governance/types";

export const committees: GovernanceCommitteeProps = {
  badge: "Standing Committees",

  title:
    "Specialized Committees Supporting Institutional Excellence",

  description:
    "NICRG's standing committees provide expert oversight, technical guidance, policy implementation, and quality assurance across the organization's strategic priorities.",

  committees: [
    {
      committee: "Research & Publications Committee",

      mandate:
        "Provides oversight for research quality, publications, grants, peer review, and scientific integrity.",

      chair: "Committee Chair",

      members: 7,

      status: "Active",
    },

    {
      committee: "Membership & Professional Development Committee",

      mandate:
        "Develops membership growth strategies, professional development programmes, mentorship initiatives, and member engagement.",

      chair: "Committee Chair",

      members: 6,

      status: "Active",
    },

    {
      committee: "Finance & Audit Committee",

      mandate:
        "Provides financial oversight, budgeting, internal controls, accountability, and institutional compliance.",

      chair: "Committee Chair",

      members: 5,

      status: "Active",
    },

    {
      committee: "Ethics & Research Integrity Committee",

      mandate:
        "Promotes ethical research practices, academic integrity, responsible conduct of research, and institutional compliance.",

      chair: "Committee Chair",

      members: 6,

      status: "Active",
    },

    {
      committee: "Policy & Governance Committee",

      mandate:
        "Reviews institutional policies, governance documents, constitutional matters, and governance effectiveness.",

      chair: "Committee Chair",

      members: 5,

      status: "Active",
    },

    {
      committee: "Conference & Events Committee",

      mandate:
        "Coordinates conferences, seminars, workshops, annual meetings, and scientific events.",

      chair: "Committee Chair",

      members: 8,

      status: "Active",
    },
  ],
};