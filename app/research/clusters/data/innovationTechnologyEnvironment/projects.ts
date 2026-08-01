import type { ClusterProjects } from "@/types/research-cluster";

export const projects: ClusterProjects = {
  badge: "Research Projects",

  title: "Current & Emerging Projects",

  description:
    "The Innovation, Technology & Environment Research Cluster coordinates interdisciplinary projects that accelerate technological innovation, environmental sustainability, and digital transformation.",

  projects: [
    {
      id: "project-001",

      title:
        "Artificial Intelligence for National Development",

      summary:
        "Developing responsible AI applications supporting education, healthcare, agriculture, governance, and sustainable development.",

      status: "Growing",

      timeline: "2026–2029",

      thematicArea:
        "Artificial Intelligence",

      partners: [
        "Universities",
        "Technology Companies",
        "Government",
      ],
    },

    {
      id: "project-002",

      title:
        "Climate Resilience & Green Innovation Programme",

      summary:
        "Generating evidence-based solutions supporting climate adaptation, renewable energy adoption, biodiversity conservation, and environmental sustainability.",

      status: "Active",

      timeline: "2025–2028",

      thematicArea:
        "Climate & Sustainability",

      partners: [
        "Environmental Agencies",
        "Universities",
        "Development Partners",
      ],
    },

    {
      id: "project-003",

      title:
        "National Innovation Observatory",

      summary:
        "Monitoring innovation performance, technology adoption, digital transformation, and commercialization across Nigeria and Africa.",

      status: "Planned",

      timeline: "2027",

      thematicArea:
        "Innovation Policy",

      partners: [
        "Government",
        "Industry",
        "Research Institutes",
      ],
    },
  ],
};