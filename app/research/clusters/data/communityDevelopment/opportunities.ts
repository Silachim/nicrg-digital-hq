import type { ClusterOpportunities } from "@/types/research-cluster";

export const opportunities: ClusterOpportunities = {
  badge: "Opportunities",

  title: "Collaborate With Us",

  description:
    "Explore opportunities to participate in research, fellowships, consultancy, grants, and collaborative community development initiatives.",

  opportunities: [
    {
      id: "opp-001",
      title: "Community Development Research Fellowship",
      category: "Research Fellowship",
      description:
        "Supports interdisciplinary researchers addressing community development challenges.",
      eligibility:
        "Early-career and established researchers.",
      status: "Upcoming",
    },
    {
      id: "opp-002",
      title: "Graduate Research Placement",
      category: "Graduate Research",
      description:
        "Research opportunities for postgraduate students working on community development topics.",
      eligibility:
        "Master's and PhD students.",
      status: "Open",
    },
    {
      id: "opp-003",
      title: "Community Partnership Programme",
      category: "Collaboration",
      description:
        "Collaborative opportunities with governments, NGOs, and development organisations.",
      eligibility:
        "Institutions and organisations.",
      status: "Open",
    },
    {
      id: "opp-004",
      title: "Community Development Consultancy",
      category: "Consultancy",
      description:
        "Consultancy services supporting policy, planning, monitoring, and evaluation.",
      eligibility:
        "Public and private sector organisations.",
      status: "Planned",
    },
  ],
};