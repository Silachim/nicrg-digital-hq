import type { ClusterPartnerships } from "@/types/research-cluster";

export const partnerships: ClusterPartnerships = {
  badge: "Strategic Partnerships",

  title: "Research Partnerships",

  description:
    "The Cluster collaborates with universities, technology companies, government agencies, environmental organisations, innovation hubs, and international development partners to accelerate research, innovation, and sustainable development.",

  partners: [
    {
      id: "partner-001",

      name: "Universities & Research Institutes",

      category: "University",

      description:
        "Collaborative interdisciplinary research, postgraduate supervision, innovation, and joint publications.",

      collaborationAreas: [
        "Research",
        "Innovation",
        "Student Exchange",
        "Publications",
      ],
    },

    {
      id: "partner-002",

      name: "Technology Companies",

      category: "Industry",

      description:
        "Supporting digital innovation, artificial intelligence, commercialization, technology transfer, and startup ecosystems.",

      collaborationAreas: [
        "Artificial Intelligence",
        "Digital Innovation",
        "Technology Transfer",
      ],
    },

    {
      id: "partner-003",

      name: "Government Ministries & Agencies",

      category: "Government",

      description:
        "Evidence-informed science, technology, innovation, environmental, and digital policy development.",

      collaborationAreas: [
        "Policy",
        "Innovation",
        "Digital Economy",
      ],
    },

    {
      id: "partner-004",

      name: "International Development Partners",

      category: "Development Partner",

      description:
        "Supporting climate resilience, sustainability, digital inclusion, renewable energy, and innovation capacity building.",

      collaborationAreas: [
        "Climate",
        "Sustainability",
        "Research Funding",
      ],
    },
  ],
};