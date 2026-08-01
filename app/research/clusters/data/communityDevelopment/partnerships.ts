import type { ClusterPartnerships } from "@/types/research-cluster";

export const partnerships: ClusterPartnerships = {
  badge: "Strategic Partnerships",

  title: "Collaborative Partnerships",

  description:
    "The cluster collaborates with governments, communities, civil society, universities, development organisations, and international partners to strengthen community development research and practice.",

  partners: [
    {
      id: "partner-001",

      name: "Local Government Authorities",

      category: "Government",

      description:
        "Collaborative research supporting evidence-informed local governance and community development.",

      collaborationAreas: [
        "Policy",
        "Community Engagement",
        "Governance",
      ],
    },

    {
      id: "partner-002",

      name: "Civil Society Organisations",

      category: "NGO",

      description:
        "Joint implementation of community-based development and social inclusion initiatives.",

      collaborationAreas: [
        "Community Projects",
        "Advocacy",
        "Capacity Building",
      ],
    },

    {
      id: "partner-003",

      name: "Development Partners",

      category: "Development Partner",

      description:
        "Supporting sustainable development programmes, research funding, and technical cooperation.",

      collaborationAreas: [
        "Research",
        "Funding",
        "Programme Development",
      ],
    },

    {
      id: "partner-004",

      name: "Universities & Research Institutes",

      category: "University",

      description:
        "Collaborative interdisciplinary research, postgraduate training, and knowledge exchange.",

      collaborationAreas: [
        "Research",
        "Publications",
        "Training",
      ],
    },
  ],
};