import type { ClusterResources } from "@/types/research-cluster";

export const resources: ClusterResources = {
  badge: "Resources",

  title: "Knowledge Resources",

  description:
    "Access practical resources, research outputs, policy tools, training materials, datasets, and community development guides produced by the Community Development Research Cluster.",

  resources: [
    {
      id: "resource-001",
      title: "Community Development Research Framework",
      description:
        "Comprehensive framework supporting evidence-informed community development practice.",
      type: "Framework",
      year: "Coming Soon",
      format: "PDF",
      downloadable: true,
    },
    {
      id: "resource-002",
      title: "Community Engagement Toolkit",
      description:
        "Practical guidance for participatory planning, stakeholder engagement, and collaborative development.",
      type: "Toolkit",
      year: "Coming Soon",
      format: "PDF",
      downloadable: true,
    },
    {
      id: "resource-003",
      title: "Local Governance Policy Brief Series",
      description:
        "Evidence-based recommendations supporting effective local governance and public participation.",
      type: "Policy Brief",
      year: "Coming Soon",
      format: "PDF",
      downloadable: true,
    },
    {
      id: "resource-004",
      title: "Community Development Dataset Repository",
      description:
        "Datasets supporting community development research and policy analysis.",
      type: "Dataset",
      year: "Coming Soon",
      format: "Digital",
      downloadable: false,
    },
  ],
};