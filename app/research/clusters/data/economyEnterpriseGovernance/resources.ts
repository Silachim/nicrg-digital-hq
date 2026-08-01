import type { ClusterResources } from "@/types/research-cluster";

export const resources: ClusterResources = {
  badge: "Resources",

  title: "Knowledge Resources",

  description:
    "Datasets, policy briefs, economic reports, governance frameworks, enterprise toolkits, and practical resources produced by the Cluster.",

  resources: [
    {
      id: "resource-001",

      title: "Economic Policy Toolkit",

      description:
        "Practical guidance supporting evidence-based economic planning, policy implementation, and institutional reforms.",

      type: "Toolkit",

      year: "2026",

      format: "PDF",

      downloadable: false,
    },

    {
      id: "resource-002",

      title: "Enterprise Development Dataset",

      description:
        "Open research dataset supporting entrepreneurship, SMEs, business innovation, and enterprise development research.",

      type: "Dataset",

      year: "2026",

      format: "CSV",

      downloadable: false,
    },

    {
      id: "resource-003",

      title: "Governance Assessment Framework",

      description:
        "Framework supporting institutional performance assessment, governance monitoring, and public sector evaluation.",

      type: "Framework",

      year: "2026",

      format: "PDF",

      downloadable: false,
    },
  ],
};