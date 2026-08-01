import type { ClusterProjects } from "@/types/research-cluster";

export const projects: ClusterProjects = {
  badge: "Research Projects",

  title: "Current & Emerging Projects",

  description:
    "The Economy, Enterprise & Governance Research Cluster coordinates collaborative research projects that strengthen economic development, enterprise growth, governance, and institutional transformation.",

  projects: [
    {
      id: "project-001",

      title:
        "National Entrepreneurship & SME Competitiveness Initiative",

      summary:
        "Developing evidence-based strategies that strengthen entrepreneurship ecosystems, business resilience, SME competitiveness, and enterprise innovation.",

      status: "Growing",

      timeline: "2026–2028",

      thematicArea:
        "Entrepreneurship",

      partners: [
        "Universities",
        "Government",
        "Private Sector",
      ],
    },

    {
      id: "project-002",

      title:
        "Public Governance & Institutional Performance Observatory",

      summary:
        "Generating evidence that supports governance reforms, institutional effectiveness, public accountability, transparency, and service delivery.",

      status: "Active",

      timeline: "2025–2027",

      thematicArea:
        "Governance",

      partners: [
        "Government",
        "Development Partners",
      ],
    },

    {
      id: "project-003",

      title:
        "Digital Economy & Financial Inclusion Programme",

      summary:
        "Supporting digital transformation, financial inclusion, fintech innovation, electronic commerce, and digital public services across Africa.",

      status: "Planned",

      timeline: "2027",

      thematicArea:
        "Digital Economy",

      partners: [
        "Financial Institutions",
        "Technology Companies",
        "Research Organisations",
      ],
    },
  ],
};