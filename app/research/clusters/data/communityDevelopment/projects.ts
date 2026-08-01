import type { ClusterProjects } from "@/types/research-cluster";

export const projects: ClusterProjects = {
  badge: "Research Projects",

  title: "Flagship Research Projects",

  description:
    "The Community Development Research Cluster undertakes multidisciplinary projects that strengthen communities, improve livelihoods, enhance governance, and promote sustainable development.",

  projects: [
    {
      id: "project-001",

      title: "Community Resilience & Climate Adaptation Initiative",

      summary:
        "Developing community-driven strategies that strengthen resilience against climate change, disasters, and environmental shocks.",

      status: "Active",

      timeline: "2026–2029",

      partners: [
        "Federal Ministry of Environment",
        "UNDP",
        "Community Organisations",
      ],

      thematicArea: "Community Resilience",
    },

    {
      id: "project-002",

      title: "Inclusive Local Governance Programme",

      summary:
        "Strengthening citizen participation, transparency, accountability, and evidence-based decision-making within local government systems.",

      status: "Growing",

      timeline: "2026–2028",

      partners: [
        "Local Government Councils",
        "Civil Society Organisations",
      ],

      thematicArea: "Governance",
    },

    {
      id: "project-003",

      title: "Youth Empowerment & Community Innovation",

      summary:
        "Supporting youth-led innovation, entrepreneurship, leadership development, and community-based solutions for sustainable livelihoods.",

      status: "Planned",

      timeline: "2027–2030",

      partners: [
        "Youth Organisations",
        "Development Partners",
      ],

      thematicArea: "Youth Development",
    },

    {
      id: "project-004",

      title: "Rural Transformation & Sustainable Livelihoods",

      summary:
        "Investigating sustainable rural development strategies that improve agriculture, livelihoods, infrastructure, and community wellbeing.",

      status: "Active",

      timeline: "2026–2030",

      partners: [
        "Agricultural Institutions",
        "Community Cooperatives",
      ],

      thematicArea: "Rural Development",
    },
  ],
};