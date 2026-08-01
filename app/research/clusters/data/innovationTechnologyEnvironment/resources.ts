import type { ClusterResources } from "@/types/research-cluster";

export const resources: ClusterResources = {
  badge: "Resources",

  title: "Knowledge Resources",

  description:
    "Datasets, policy briefs, technical reports, innovation toolkits, software resources, and environmental knowledge products developed by the Cluster.",

  resources: [
    {
      id: "resource-001",

      title:
        "Artificial Intelligence Policy Toolkit",

      description:
        "Practical guidance for responsible AI development, governance, and adoption.",

      type: "Toolkit",

      year: "2026",

      format: "PDF",

      downloadable: false,
    },

    {
      id: "resource-002",

      title:
        "Innovation Ecosystem Dataset",

      description:
        "Research dataset supporting innovation, entrepreneurship, and technology policy analysis.",

      type: "Dataset",

      year: "2026",

      format: "CSV",

      downloadable: false,
    },

    {
      id: "resource-003",

      title:
        "Climate Adaptation Technical Report",

      description:
        "Evidence-based recommendations supporting environmental sustainability and climate resilience.",

      type: "Technical Report",

      year: "2026",

      format: "PDF",

      downloadable: false,
    },
  ],
};