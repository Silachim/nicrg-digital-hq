import type { ClusterResources } from "@/types/research-cluster";

export const resources: ClusterResources = {
  badge: "Resources",

  title: "Knowledge Resources",

  description:
    "Datasets, policy briefs, toolkits, reports, frameworks, and educational resources produced by the Human Capital & Education Research Cluster.",

  resources: [
    {
      id: "resource-001",

      title: "Human Capital Policy Toolkit",

      description:
        "Practical guidance for governments and institutions implementing evidence-based human capital reforms.",

      type: "Toolkit",

      year: "2026",

      format: "PDF",

      downloadable: false,
    },

    {
      id: "resource-002",

      title: "Education Development Dataset",

      description:
        "Open research dataset supporting educational planning, policy analysis, and institutional research.",

      type: "Dataset",

      year: "2026",

      format: "CSV",

      downloadable: false,
    },

    {
      id: "resource-003",

      title: "Teacher Professional Development Framework",

      description:
        "Framework supporting continuous professional learning, instructional quality, and educational leadership.",

      type: "Framework",

      year: "2026",

      format: "PDF",

      downloadable: false,
    },
  ],
};