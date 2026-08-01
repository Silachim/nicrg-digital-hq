import type { ClusterPartnerships } from "@/types/research-cluster";

export const partnerships: ClusterPartnerships = {
  badge: "Strategic Partnerships",

  title: "Research Partnerships",

  description:
    "The Cluster collaborates with governments, universities, financial institutions, businesses, development organisations, international agencies, and civil society to generate evidence that strengthens economies, enterprises, governance systems, and sustainable development.",

  partners: [
    {
      id: "partner-001",

      name: "Universities & Research Institutes",

      category: "University",

      description:
        "Collaborative research, postgraduate supervision, publications, innovation, and grant development.",

      collaborationAreas: [
        "Joint Research",
        "Publications",
        "Research Exchange",
        "Graduate Training",
      ],
    },

    {
      id: "partner-002",

      name: "Federal & State Government Ministries",

      category: "Government",

      description:
        "Evidence-informed policymaking, governance reforms, economic planning, institutional strengthening, and public finance.",

      collaborationAreas: [
        "Public Policy",
        "Governance",
        "Economic Planning",
      ],
    },

    {
      id: "partner-003",

      name: "Development Partners & International Organisations",

      category: "Development Partner",

      description:
        "Supporting economic development, entrepreneurship, governance reforms, financial inclusion, and sustainable development initiatives.",

      collaborationAreas: [
        "Economic Development",
        "Governance",
        "Capacity Building",
      ],
    },

    {
      id: "partner-004",

      name: "Industry & Financial Institutions",

      category: "Industry",

      description:
        "Collaborative innovation, enterprise development, digital economy research, investment promotion, and workforce development.",

      collaborationAreas: [
        "Innovation",
        "Enterprise Development",
        "Financial Inclusion",
      ],
    },
  ],
};